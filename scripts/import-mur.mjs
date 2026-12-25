import { extractCallTitles } from "./mur-titles.mjs";
import { extractTableFields, normalizeLabel, stripHtml, decodeHtml, assertMurSearchForm, assertMurSearchResults } from "./mur-html.mjs";
import { writeFile, mkdir } from "node:fs/promises";
import { detectFundingFromFields } from "./mur-funding.mjs";
import { fetchTextWithRetry } from "./fetch-text.mjs";

const BASE_URL = "https://bandi.mur.gov.it";

const categories = [
  {
    key: "doctorates",
    label: "Dottorati",
    positionType: "PhD",
    searchPath: "/doctorate.php/public/cercaFellowship"
  },
  {
    key: "technologists",
    label: "Tecnologi",
    positionType: "Tecnologo",
    searchPath: "/tecno.php/public/cercaJobs"
  },
  {
    key: "research-grants",
    label: "Assegni di ricerca",
    positionType: "Assegno",
    searchPath: "/bandi.php/public/cercaFellowship"
  },
  {
    key: "fixed-term-researchers",
    label: "Ricercatori a tempo determinato",
    positionType: "RTT",
    searchPath: "/jobs.php/public/cercaJobs"
  },
  {
    key: "professor-calls",
    label: "Chiamate professori",
    positionType: "Professore II fascia",
    searchPath: "/profcalls.php/public/cercaJobs"
  },
  {
    key: "research-contracts",
    label: "Contratti di ricerca",
    positionType: "Contratto di ricerca",
    searchPath: "/contrattidiricerca.php/public/cercaFellowship"
  },
  {
    key: "research-assignments",
    label: "Incarichi di ricerca",
    positionType: "Incarico di ricerca",
    searchPath: "/incarichidiricerca.php/public/cercaFellowship"
  },
  {
    key: "postdoc-assignments",
    label: "Incarichi post doc",
    positionType: "Postdoc",
    searchPath: "/incarichipostdoc.php/public/cercaFellowship"
  }
];

const args = new Map(
  process.argv
    .slice(2)
    .map((arg) => arg.split("="))
    .filter(([key, value]) => key?.startsWith("--") && value !== undefined)
    .map(([key, value]) => [key.slice(2), value])
);

const limitArg = args.get("limit") ?? "5";
const limit = limitArg === "all" ? Infinity : Number(limitArg);
const categoryFilter = args.get("category");
const outputPath = args.get("out") ?? "data/mur-sample.json";
const status = args.get("status") ?? "open";

const selectedCategories = categoryFilter
  ? categories.filter((category) => category.key === categoryFilter)
  : categories;

if (selectedCategories.length === 0) {
  throw new Error(`Unknown category: ${categoryFilter}`);
}

const results = [];
const failedDetails = [];
const isolatedDetailStatuses = new Set([404, 410, 500, 502, 503, 504]);
const maxFailedDetails = 10;
const importStartedAt = new Date().toISOString();

for (const category of selectedCategories) {
  const searchUrl = await buildSearchUrl(category, status);
  const searchHtml = await fetchText(searchUrl);
  const allDetailUrls = extractDetailUrls(searchHtml, category);
  assertMurSearchResults(searchHtml, allDetailUrls.length, searchUrl.href);
  const detailUrls = allDetailUrls.slice(0, Number.isFinite(limit) ? limit : undefined);
  let imported = 0;

  for (const detailUrl of detailUrls) {
    const externalId = detailUrl.pathname.split("/").at(-1);
    let detailHtml;
    try {
      detailHtml = await fetchText(detailUrl);
    } catch (error) {
      // A broken detail page still present in a successful search is not a withdrawal.
      // Do not suppress permission/rate-limit errors or broad source failures.
      if (!isolatedDetailStatuses.has(error.status)) throw error;
      failedDetails.push({ sourceCategory: category.key, externalId, sourceUrl: detailUrl.href, status: error.status });
      console.warn(`MUR detail deferred: HTTP ${error.status} ${detailUrl.href}`);
      if (failedDetails.length > maxFailedDetails) {
        throw new Error(`More than ${maxFailedDetails} MUR details unavailable; keeping the previous catalog.`, { cause: error });
      }
      continue;
    }
    const fields = extractTableFields(detailHtml);
    if (Object.keys(fields).length === 0) {
      throw new Error(`MUR source validation failed (missing detail fields): ${detailUrl.href}. Previous catalog retained.`);
    }

    results.push({
      externalId,
      sourceName: "MUR/Cineca",
      sourceCategory: category.key,
      sourceCategoryLabel: category.label,
      sourceUrl: detailUrl.href,
      importedAt: new Date().toISOString(),
      positionType: category.positionType,
      ...extractCallTitles(fields),
      institution: pickFirst(fields, ["Organizzazione/Ente", "Ente", "Nome dell'Ente finanziatore"]),
      department: pickFirst(fields, ["Facolta/Dipartimento/Laboratorio di ricerca", "Facoltà/Dipartimento/Laboratorio di ricerca"]),
      city: pickFirst(fields, ["Citta", "Città"]),
      province: pickFirst(fields, ["Stato/Provincia"]),
      country: pickFirst(fields, ["Paese"]),
      publishedAt: parseItalianDate(pickFirst(fields, ["Data del bando"])),
      deadline: parseItalianDate(pickFirst(fields, ["Data di scadenza del bando"])),
      gsd: pickFirst(fields, ["G.S.D.", "GSD"]),
      ssd: pickFirst(fields, ["S.S.D", "SSD"]),
      researchField: pickFirst(fields, ["Campo principale della ricerca"]),
      researchSubfield: pickFirst(fields, ["Sottocampo della ricerca"]),
      positionsAvailable: pickFirst(fields, ["Numero posti"]),
      contractType: pickFirst(fields, ["Tipo di contratto"]),
      time: pickFirst(fields, ["Tempo"]),
      applicationMode: pickFirst(fields, ["Come candidarsi"]),
      officialWebsite: pickFirst(fields, ["Sito web del bando", "Sito web"]),
      amount: pickFirst(fields, ["Importo annuale", "Stanziamento annuale"]),
      duration: pickFirst(fields, ["Massima durata della borsa", "Periodicità"]),
      description: pickFirst(fields, [
        "Descrizione sintetica in italiano",
        "Descrizione del bando in italiano"
      ]),
      descriptionEn: pickFirst(fields, [
        "Descrizione sintetica in inglese",
        "Descrizione del bando in inglese"
      ]),
      requirements: pickFirst(fields, [
        "Requisiti specifici in italiano",
        "Competenze richieste in italiano"
      ]),
      fundingType: detectFundingFromFields(fields),
      rawFields: fields
    });
    imported += 1;
  }

  console.log(
    `${category.label}: ${imported}/${detailUrls.length} detail URLs imported from ${searchUrl.href}`
  );
}

await mkdir(outputPath.split("/").slice(0, -1).join("/") || ".", { recursive: true });
await writeFile(
  outputPath,
  `${JSON.stringify(
    {
      importStartedAt,
      importFinishedAt: new Date().toISOString(),
      status,
      limit,
      count: results.length,
      failedDetails,
      results
    },
    null,
    2
  )}\n`,
  "utf8"
);

console.log(`Wrote ${results.length} records to ${outputPath}; ${failedDetails.length} details deferred`);

async function buildSearchUrl(category, statusValue) {
  const url = new URL(category.searchPath, BASE_URL);
  const html = await fetchText(url);
  const form = extractSearchForm(html);
  assertMurSearchForm(html, form.selects, url.href);
  const params = new URLSearchParams();

  for (const input of form.hiddenInputs) {
    params.set(input.name, input.value);
  }

  for (const select of form.selects) {
    const defaultValue = select.options.find((option) => option.selected)?.value ?? select.options[0]?.value;
    params.set(select.name, defaultValue ?? "%");
  }

  if (!params.has("azione")) {
    params.set("azione", "cerca");
  }

  if (statusValue === "open") {
    const statusSelect = form.selects.find((select) => /status_id$/i.test(select.name));
    if (statusSelect) {
      params.set(statusSelect.name, "2-3");
    }
  }

  url.search = params.toString();
  return url;
}

async function fetchText(url) {
  return fetchTextWithRetry(url, {
    headers: {
      "user-agent": "ResearchRadarItalyMVP/0.1 (+https://example.local)",
      accept: "text/html,application/xhtml+xml"
    }
  });
}

function extractSearchForm(html) {
  const formHtml = html.match(/<form\b[\s\S]*?<\/form>/i)?.[0] ?? "";
  const selects = [...formHtml.matchAll(/<select\b[^>]*name="([^"]+)"[^>]*>([\s\S]*?)<\/select>/gi)].map(
    ([, name, body]) => ({
      name,
      options: [...body.matchAll(/<option\b([^>]*)value="([^"]*)"[^>]*>([\s\S]*?)<\/option>/gi)].map(
        ([, attrs, value, label]) => ({
          value: decodeHtml(value.trim()),
          label: stripHtml(label),
          selected: /selected/i.test(attrs)
        })
      )
    })
  );

  const hiddenInputs = [...formHtml.matchAll(/<input\b[^>]*type="hidden"[^>]*>/gi)].map(([input]) => ({
    name: input.match(/\bname="([^"]+)"/i)?.[1] ?? "",
    value: decodeHtml(input.match(/\bvalue="([^"]*)"/i)?.[1] ?? "")
  })).filter((input) => input.name);

  return { selects, hiddenInputs };
}

function extractDetailUrls(html, category) {
  const moduleName = category.searchPath.split("/")[1];
  const pattern = new RegExp(`href="([^"]*${escapeRegex(moduleName)}\\/public\\/(?:job|fellowship)\\/id_(?:job|fellow)\\/\\d+)"`, "gi");
  const urls = [...html.matchAll(pattern)].map(([, href]) => new URL(href, BASE_URL));
  const seen = new Set();

  return urls.filter((url) => {
    if (seen.has(url.href)) {
      return false;
    }
    seen.add(url.href);
    return true;
  });
}

function pickFirst(fields, labels) {
  for (const label of labels) {
    const normalized = normalizeLabel(label);
    if (fields[normalized]) {
      return fields[normalized];
    }
  }
  return "";
}

function parseItalianDate(value) {
  const match = value.match(/\b(\d{2})\/(\d{2})\/(\d{4})\b/);
  if (!match) {
    return "";
  }
  const [, day, month, year] = match;
  return `${year}-${month}-${day}`;
}


function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
