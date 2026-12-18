const proceduralOpening = /^(selezione pubblica|procedura selettiva|procedura di selezione|avviso pubblico|procedura comparativa|bando di selezione)\b/i;
const administrativeTitle = /^(?:(?:n\.\s*)?\d+\s+(?:(?:posti?|posizioni?)\s+(?:da|di)\s+)?(?:professor|ricercator|contratt|incarich)|(?:contratto|incarico)\s+(?:di ricerca|post-doc)\s+art\.)/i;

// Only this complete admissions text: a longer description may also explain the project.
const doctoralAdmission = "L'ammissione al corso di Dottorato con relativa borsa a tema sara' decisa sulla base della valutazione del curriculum di studi e dei titoli di studio, della lettera di motivazione e di un elaborato illustrativo dello sviluppo di una possibile ricerca di dottorato, che i candidati invieranno contestualmente alla loro iscrizione al concorso";

// Checked against the 42nd cycle, third call, on 16 Dec 2026. This is a
// call-level reference only: repeated titles do not identify individual annexes.
const polimiThirdCall = new Set([
  321664, 321665, 321667, 321668, 321669, 321670, 321671, 321672, 321673, 321674, 321675, 321676,
  321677, 321678, 321679, 321680, 321681, 321682, 321683, 321684, 321685, 321686, 321687, 321688,
  321689, 321690, 321691, 321692, 321693, 321694, 321695, 321696, 321697, 321698, 321699, 321700,
  321701, 321702, 321703, 321704, 321705, 321706, 321707, 321708, 321709, 321710, 321711, 321712,
  321713, 321714, 321715, 321716, 321717, 321718, 321719, 321720, 321721, 321722, 321723, 321724,
  321725, 321726, 321727, 321728, 321729, 321730, 321731, 321732, 321733, 321734, 321735, 321736,
  321737, 321738, 321739, 321740, 321741, 321742, 321743, 321744, 321745, 321746, 321747, 321748,
  321749, 321750, 321751, 321752, 321753, 321754, 321755, 321756, 321757, 321758, 321759, 321760,
  321761, 321762, 321763, 321764, 321765, 321766, 321767, 321768, 321769, 321770, 321771, 321772,
  321773, 321774, 321775, 321776, 321777, 321778, 321779, 321780, 321781, 321782, 321783, 321784,
  321832, 321833, 321834, 321835, 321836, 321837, 321838, 321839, 321840, 321841, 321842, 321843,
  321844, 322071
]);

// UniPG D.R. 3117/2026, Allegato 1 (pp. 2, 5, 10, 14). These are
// admission places, not a single research topic or five separate notices.
export function doctoralCourses(position) {
  if (position.archivedAt ||
      position.id !== "mur-doctorates-322123" ||
      position.sourceUrl !== "https://bandi.mur.gov.it/doctorate.php/public/fellowship/id_fellow/322123" ||
      position.institution !== "Università degli Studi di Perugia" ||
      position.positionType !== "PhD" ||
      position.deadline !== "2027-01-11" ||
      position.publishedAt !== "2026-12-11" ||
      position.title !== "Bando per l'ammissione a 5 posizioni Corsi di Dottorato XLII ciclo a.a. 2026_2027" ||
      position.summary !== "Bando per l'ammissione a n. 5 posizioni per Corsi di Dottorato di ricerca del XLII ciclo") return null;
  return [
    { code: "DR202", name: "Diritto dei consumi", places: 1 },
    { code: "DR209", name: "Legalità, culture politiche e democrazia", places: 1 },
    { code: "DR210", name: "Medicina clinica e molecolare", places: 2 },
    { code: "DR211", name: "Medicina e chirurgia traslazionale", places: 1 }
  ];
}

export function doctoralCallUrl(position) {
  const id = /^mur-doctorates-(\d{6})$/.exec(position.id)?.[1];
  if (!id || !polimiThirdCall.has(Number(id)) || position.positionType !== "PhD" ||
      position.institution !== "Politecnico di Milano" || position.deadline !== "2027-01-14" ||
      position.sourceUrl !== `https://bandi.mur.gov.it/doctorate.php/public/fellowship/id_fellow/${id}` ||
      cleanText(position.summary) !== doctoralAdmission) return null;
  return "https://www.polimi.it/dottorato/futuri-dottorandi/ammissione/bandi-e-posizioni-aperte/ciclo-42/3-bando";
}

export function positionTopicPresentation(title, summary, active = true) {
  const officialTitle = cleanText(title);
  const sourceSummary = cleanText(summary);

  if (active && sourceSummary === doctoralAdmission) {
    return { label: "Procedura di ammissione", text: sourceSummary };
  }

  if (!proceduralOpening.test(sourceSummary)) {
    return {
      label: "Argomento o descrizione del bando",
      text: sourceSummary
    };
  }

  if (officialTitle && !proceduralOpening.test(officialTitle) && !administrativeTitle.test(officialTitle)) {
    return {
      label: "Argomento dal titolo ufficiale",
      text: officialTitle
    };
  }

  const explicitProjectTitle = extractExplicitProjectTitle(sourceSummary);
  if (explicitProjectTitle) {
    return {
      label: "Argomento dal progetto ufficiale",
      text: explicitProjectTitle
    };
  }

  return {
    label: "Argomento",
    text: "Non specificato nella descrizione MUR disponibile; consulta il bando ufficiale."
  };
}

function extractExplicitProjectTitle(value) {
  const match = value.match(/progetto dal titolo\s*[“"]([^”"]{5,180})[”"]/i);
  return match ? cleanText(match[1]) : "";
}

function cleanText(value) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}
