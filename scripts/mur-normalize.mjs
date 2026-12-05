import { meaningfulRequirements } from "../lib/requirements.mjs";
import { applyVerifiedPositionEnrichment } from "../lib/verified-position-enrichments.mjs";
export function normalizeRecords(records) {
  return dedupePositions(
    records
      .map(toPosition)
      .filter((position) => position.title && position.institution && position.deadline)
  );
}

export function toPosition(record) {
  const description = firstText(record.description, record.descriptionEn, record.title);
  const title = firstText(record.title, record.titleEn, `${record.positionType} - ${record.institution}`);
  const institution = cleanInstitution(record.institution);
  const sourceUrl = canonicalizeUrl(record.sourceUrl);
  const location = normalizeLocation(firstText(record.city, record.province, "Italia"));
  const professorRank = inferProfessorRank(record);
  // Preserve eligibility conditions, alternatives and exclusions from the source.
  const requirements = meaningfulRequirements([record.requirements, record.applicationMode]);

  const multipleScientificSectors = [record.gsd, record.ssd].some((value) => typeof value === "string" && value.includes("\n"));
  const review = reviewSignals({
    multipleScientificSectors,
    title,
    institution,
    location,
    region: inferRegion(location, institution, description),
    discipline: multipleScientificSectors ? "Altro / interdisciplinare" : inferDiscipline(record.researchField, record.gsd, record.ssd, title, description),
    sourceUrl
  });

  return applyVerifiedPositionEnrichment({
    id: `mur-${record.sourceCategory}-${record.externalId}`,
    title,
    institution,
    department: firstText(
      record.department,
      record.rawFields?.["Facolta/Dipartimento/Laboratorio di ricerca"],
      record.rawFields?.["Facolta'/Dipartimento/Laboratorio di ricerca"],
      "Da bando ufficiale"
    ),
    location,
    region: review.region,
    positionType: normalizePositionType(record.positionType, record, professorRank),
    professorRank,
    discipline: review.discipline,
    ssd: firstText(record.ssd, record.gsd, "-"),
    gsd: firstText(record.gsd, ""),
    fundingType: normalizeFunding(record.fundingType),
    deadline: record.deadline,
    deadlineStatus: deadlineStatus(record.deadline),
    publishedAt: firstText(record.publishedAt, record.importedAt?.slice(0, 10), ""),
    sourceName: record.sourceName,
    sourceUrl,
    salaryOrAmount: formatAmount(record.amount, record.rawFields?.Valuta),
    duration: record.duration || "Da bando ufficiale",
    language: record.descriptionEn ? "IT/EN" : "IT",
    summary: truncate(description, 420),
    requirements: requirements.length > 0 ? requirements : ["Requisiti indicati nel bando ufficiale"],
    dedupeKey: dedupeKey({ title, institution, deadline: record.deadline }),
    reviewStatus: review.status,
    confidenceScore: review.confidenceScore,
    reviewReasons: review.reasons
  });
}

function dedupePositions(items) {
  const bySourceId = new Map();
  const byUrl = new Map();
  const byComposite = new Map();

  for (const item of items) {
    const existing =
      bySourceId.get(item.id) ??
      byUrl.get(item.sourceUrl);

    if (existing) {
      existing.duplicateSourceIds = Array.from(new Set([...(existing.duplicateSourceIds ?? []), item.id]));
      continue;
    }

    const compositeKey = isSpecificDedupeKey(item.dedupeKey) ? item.dedupeKey : "";
    const candidates = compositeKey ? (byComposite.get(compositeKey) ?? []) : [];
    const possibleDuplicate = candidates.find((other) => !differentKnownSectors(item.ssd, other.ssd));

    if (possibleDuplicate) {
      item.possibleDuplicateOf = possibleDuplicate.id;
      item.reviewStatus = "needs_review";
      item.reviewReasons = Array.from(new Set([...(item.reviewReasons ?? []), "possible_duplicate"]));
      item.confidenceScore = Math.min(item.confidenceScore ?? 0.8, 0.71);
      possibleDuplicate.possibleDuplicateSourceIds = Array.from(
        new Set([...(possibleDuplicate.possibleDuplicateSourceIds ?? []), item.id])
      );
    }

    bySourceId.set(item.id, item);
    byUrl.set(item.sourceUrl, item);
    if (compositeKey) {
      byComposite.set(compositeKey, [...candidates, item]);
    }
  }

  return Array.from(bySourceId.values());
}

// Only disjoint, explicitly recognized modern SSD codes establish this distinction.
function differentKnownSectors(a, b) {
  const codes = (value) => new Set(String(value ?? "").toUpperCase().match(/\b[A-Z]+-\d{2}\/[A-Z]\b/g) ?? []);
  const left = codes(a), right = codes(b);
  return left.size > 0 && right.size > 0 && ![...left].some((code) => right.has(code));
}

function firstText(...values) {
  return values.find((value) => typeof value === "string" && value.trim())?.trim() ?? "";
}

function truncate(value, maxLength) {
  const clean = value.replace(/\s+/g, " ").trim();
  return clean.length > maxLength ? `${clean.slice(0, maxLength - 1).trim()}...` : clean;
}

function cleanInstitution(value) {
  return String(value ?? "").replace(/\s+/g, " ").replace(/^UNIVERSITA'/i, "Universita").trim();
}

function normalizePositionType(value, record, professorRank = "") {
  const text = searchText(value, record.title, record.titleEn, record.description, record.descriptionEn, record.contractType);
  if (record.sourceCategory === "fixed-term-researchers") return "RTT";
  if (record.sourceCategory === "research-contracts") return "Contratto di ricerca";
  if (record.sourceCategory === "research-assignments") return "Incarico di ricerca";
  if (record.sourceCategory === "postdoc-assignments") return "Postdoc";
  if (record.sourceCategory === "technologists") return "Tecnologo";
  if (record.sourceCategory === "doctorates") return "PhD";
  if (record.sourceCategory === "professor-calls" && professorRank) return professorRank;
  if (text.includes("postdoc")) return "Postdoc";
  if (text.includes("incarico")) return "Incarico di ricerca";
  if (text.includes("contratto")) return "Contratto di ricerca";
  if (text.includes("tecnologo")) return "Tecnologo";
  if (text.includes("phd") || text.includes("dottorato")) return "PhD";
  if (text.includes("professore straordinario")) return "Professore straordinario";
  if (text.includes("professore ordinario") || text.includes("prima fascia")) return "Professore I fascia";
  if (text.includes("professore") || text.includes("associato") || text.includes("seconda fascia")) {
    return "Professore II fascia";
  }
  if (text.includes("rtt") || text.includes("ricercatore")) return "RTT";
  return value;
}

function normalizeFunding(value) {
  const allowed = new Set(["MUR", "PNRR", "PRIN", "ERC", "Horizon", "MSCA", "Dipartimentale", "Non specificato"]);
  return allowed.has(value) ? value : "Non specificato";
}

function inferDiscipline(researchField, gsd, ssd, title, description) {
  const primaryText = searchText(researchField, gsd, ssd, title);
  const sector = sectorPrefix(researchField, gsd, ssd);

  // The official SSD prefix is the strongest available signal: PSIC belongs to
  // psychology even though its numeric macro-sector (11) also includes other
  // humanities and social-science disciplines.
  if (/\bpsic-\d{2}(?:\/[a-z])?\b/.test(primaryText)) return "Psicologia";
  if (sector === "06") return "Medicina e salute";
  if (sector === "05") return "Biologia, biotech e farmacia";
  if (sector === "09" || /01\/info|info-01/.test(primaryText)) return "Ingegneria, informatica e AI";
  if (["01", "02", "03"].includes(sector)) return "Matematica, fisica e chimica";
  if (["04", "07"].includes(sector)) return "Ambiente, agraria e veterinaria";
  if (sector === "08") return "Architettura, design e territorio";
  if (["12", "13", "14"].includes(sector)) return "Economia, diritto e politica";
  if (["10", "11"].includes(sector)) return "Filosofia, storia, lingue e pedagogia";

  return disciplineFromText(primaryText) ?? disciplineFromText(searchText(description)) ?? "Altro / interdisciplinare";
}

function disciplineFromText(text) {
  const matches = [
    ["Medicina e salute", /\b06\/|meds|medicin|clinical|sanitar|health|chirurg|cardiolog|neurolog/],
    ["Biologia, biotech e farmacia", /\b05\/|bios|biolog|biochim|biotec|farmac|neuroscien|neuroscienz|neurobiolog|neurorehabilit|neurodegener|bioinformat/],
    ["Ingegneria, informatica e AI", /\b09\/|\b01\/info|iind|iinf|info-01|informat|computer|software|data[-\s]science|machine[-\s]learning|neuromorph|robot|elettronic|automatica/],
    ["Matematica, fisica e chimica", /\b01\/|\b02\/|\b03\/|math|matemat|statistic|phys|fisic|astronom|chem|chimic|nuclear|photon/],
    ["Ambiente, agraria e veterinaria", /\b04\/|\b07\/|earth|geolog|geo|agri|veterinar|food|agrar|ambient|groundwater|water resource|hydrolog/],
    ["Architettura, design e territorio", /\b08\/|cear|architett|architectural|urban|territor|civil|edil|costruzion|reconstruction|\bphd in design\b|\bdesign studies\b|\btematica,?\s+design$/],
    ["Economia, diritto e politica", /\b12\/|\b13\/|\b14\/|giur|diritto|law|econ|econom|finanz|politic|relazioni internazionali|\bphd in management\b|\bmanagement studies\b/],
    ["Psicologia", /\bpsic-\d{2}(?:\/[a-z])?\b|psicolog|psycholog|psychometr/],
    ["Filosofia, storia, lingue e pedagogia", /\b10\/|\b11\/|hist|filol|letteratur|literat|linguist|cultural|archeolog|filosof|sociolog|pedagog|anthropolog|music|artistic|performing arts|\barte\b|patrimonio culturale/]
  ].filter(([, pattern]) => pattern.test(text)).map(([discipline]) => discipline);

  return matches.length === 1 ? matches[0] : null;
}

function inferRegion(...values) {
  const city = searchText(...values);
  const map = [
    [/aosta/, "Valle d'Aosta"],
    [/torino|turin|novara|vercelli|alessandria|cuneo|asti/, "Piemonte"],
    [/milano|milan|pavia|brescia|bergamo|como|lecco|varese|mantova|cremona|lodi|pieve emanuele/, "Lombardia"],
    [/bolzano|bozen|trento/, "Trentino-Alto Adige"],
    [/padova|padua|venezia|venice|verona|vicenza|treviso|rovigo|belluno/, "Veneto"],
    [/trieste|udine/, "Friuli-Venezia Giulia"],
    [/genova|genoa|savona|imperia|la spezia/, "Liguria"],
    [/bologna|modena|parma|ferrara|ravenna|forli|cesena|rimini|reggio emilia/, "Emilia-Romagna"],
    [/lucca|pisa|firenze|florence|siena|arezzo|livorno|grosseto|prato|pistoia/, "Toscana"],
    [/perugia|terni/, "Umbria"],
    [/ancona|urbino|macerata|camerino|ascoli|pesaro/, "Marche"],
    [/roma|rome|viterbo|latina|frosinone|rieti/, "Lazio"],
    [/l'aquila|aquila|chieti|pescara|teramo/, "Abruzzo"],
    [/campobasso|isernia/, "Molise"],
    [/napoli|naples|salerno|benevento|caserta|avellino/, "Campania"],
    [/lecce|bari|foggia|taranto|brindisi/, "Puglia"],
    [/potenza|matera/, "Basilicata"],
    [/catanzaro|cosenza|reggio calabria|crotone|vibo valentia/, "Calabria"],
    [/palermo|catania|messina|cefalu|agrigento|caltanissetta|enna|ragusa|siracusa|trapani/, "Sicilia"],
    [/cagliari|sassari|oristano|nuoro/, "Sardegna"]
  ];
  return map.find(([pattern]) => pattern.test(city))?.[1] ?? "Italia";
}

function formatAmount(amount, currency) {
  if (amount == null || String(amount).trim() === "") return "Da bando ufficiale";
  const text = String(amount).trim();
  const token = text.replace(/^(?:€|EUR|euro)\s*/i, "").replace(/\s*(?:€|EUR|euro)$/i, "");
  const number = typeof amount === "number" ? amount : parseAmountToken(token);
  const label = Number.isFinite(number)
    ? new Intl.NumberFormat("it-IT").format(number)
    : text;
  if (!currency || (!Number.isFinite(number) && /(?:€|\bEUR\b|\beuro\b)/i.test(label))) return label;
  return `${label} ${currency}`;
}

function parseAmountToken(token) {
  // MUR uses dots for thousands and commas for cents. Accept unambiguous
  // international and space-grouped input as well; do not strip arbitrary text.
  if (/^[+-]?\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(token)) {
    return Number(token.replace(/\./g, "").replace(",", "."));
  }
  if (/^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(token)) {
    return Number(token.replace(/,/g, ""));
  }
  if (/^[+-]?\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d{1,2})?$/.test(token)) {
    return Number(token.replace(/[ \u00a0\u202f]/g, "").replace(",", "."));
  }
  if (/^[+-]?\d+(?:[.,]\d{1,2})?$/.test(token)) {
    return Number(token.replace(",", "."));
  }
  return NaN;
}

function inferProfessorRank(record) {
  const text = searchText(
    record.positionType,
    record.title,
    record.titleEn,
    record.contractType,
    record.description,
    record.descriptionEn,
    record.rawFields?.Qualifica,
    record.rawFields?.["Tipo di contratto"]
  );

  if (/professore straordinario|straordinario/.test(text)) return "Professore straordinario";
  if (/professore ordinario|ordinario|prima fascia|\bi fascia\b|\b1 fascia\b/.test(text)) return "Professore I fascia";
  if (/professore associato|associato|seconda fascia|\bii fascia\b|\b2 fascia\b/.test(text)) return "Professore II fascia";
  return "";
}

function deadlineStatus(value) {
  if (!value) return "unknown";
  const today = new Date().toISOString().slice(0, 10);
  if (value < today) return "expired";

  const deadline = new Date(`${value}T00:00:00Z`);
  const now = new Date(`${today}T00:00:00Z`);
  const days = Math.ceil((deadline.getTime() - now.getTime()) / 86400000);
  return days <= 14 ? "closing_soon" : "open";
}

function canonicalizeUrl(value) {
  try {
    const url = new URL(value);
    url.hash = "";
    url.searchParams.sort();
    return url.href.replace(/\/$/, "");
  } catch {
    return String(value ?? "").trim();
  }
}

function dedupeKey({ title, institution, deadline }) {
  return [normalizeKey(title), normalizeKey(institution), deadline].filter(Boolean).join("|");
}

function isSpecificDedupeKey(value) {
  const [titleKey] = String(value ?? "").split("|");
  if (titleKey.length < 32) return false;
  if (/^(postdoc|incarico ricerca|contratto ricerca|assegno ricerca|tecnologo|phd)(\s|$)/.test(titleKey)) return false;
  return true;
}

function normalizeKey(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(universita|university|degli|delle|della|del|di|the|and|at|presso)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeLocation(value) {
  return value
    .replace(/\bMilan\b/i, "Milano")
    .replace(/\bRome\b/i, "Roma")
    .replace(/\bVenice\b/i, "Venezia")
    .replace(/\bGenoa\b/i, "Genova")
    .replace(/\bTurin\b/i, "Torino")
    .replace(/\bNaples\b/i, "Napoli")
    .replace(/\s+/g, " ")
    .trim();
}

function searchText(...values) {
  return values
    .filter(Boolean)
    .join(" ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function sectorPrefix(...values) {
  const text = values.filter(Boolean).join(" ");
  return text.match(/\b(0[1-9]|1[0-4])\//)?.[1] ?? "";
}

function reviewSignals({ title, institution, location, region, discipline, sourceUrl, multipleScientificSectors }) {
  const reasons = [];

  if (!sourceUrl) reasons.push("missing_source_url");
  if (region === "Italia") reasons.push("unknown_region");
  if (multipleScientificSectors) reasons.push("multiple_scientific_sectors");
  else if (discipline === "Altro / interdisciplinare") reasons.push("unknown_discipline");
  if (normalizeKey(title).length < 32) reasons.push("generic_title");
  if (normalizeKey(institution).length < 4) reasons.push("generic_institution");
  if (normalizeKey(location) === "italia") reasons.push("generic_location");

  const confidenceScore = Math.max(0.35, Number((0.95 - reasons.length * 0.12).toFixed(2)));

  return {
    region,
    discipline,
    reasons,
    confidenceScore,
    status: reasons.length > 0 ? "needs_review" : "auto_published"
  };
}
