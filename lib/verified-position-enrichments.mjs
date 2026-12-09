// The MUR city for these records is the funding body's office.
const verifiedWorkLocations = {
  "mur-postdoc-assignments-321529": {
    sourceUrl: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321529",
    verificationUrl: "https://jobs.dsi.infn.it/borseassegni/pdf/getfile.php?filename=29403.pdf",
    location: "Catania",
    region: "Sicilia"
  },
  "mur-research-assignments-321025": {
    sourceUrl: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321025",
    verificationUrl: "https://jobs.dsi.infn.it/borseassegni/pdf/getfile.php?filename=29373.pdf",
    location: "Lecce",
    region: "Puglia"
  },
  "mur-research-assignments-321408": {
    sourceUrl: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321408",
    verificationUrl: "https://jobs.dsi.infn.it/borseassegni/pdf/getfile.php?filename=29381.pdf",
    location: "Bari",
    region: "Puglia"
  }
};

const verifiedPositionEnrichments = {
  "mur-postdoc-assignments-318767": {
    verificationUrl: "https://expertise.unimi.it/resource/orgunit/5804",
    title: "Trascrittomica spaziale e riproduzione apomittica nelle piante (STAR-Plants)",
    department: "Dipartimento di Bioscienze",
    summary:
      "Ricerca nel progetto STAR-Plants sull’apomissia, con l’obiettivo di individuare regolatori genetici mediante trascrittomica spaziale e studio di linee mutanti in Hieracium e Taraxacum."
  },
  "mur-postdoc-assignments-317743": {
    verificationUrl: "https://web.uniroma1.it/trasparenza/bando/246703_ipd-01/26",
    summary:
      "L’incarico riguarda attività di ricerca e collaborazione didattica in psichiatria: corsi ECM provider Sapienza, corso integrato di Psichiatria e Psicologia Clinica e protocolli attivi in psichiatria di consultazione e nei pazienti con disturbo ossessivo-compulsivo.",
    duration: "12 mesi",
    salaryOrAmount: "€ 39.224,28 lordo dipendente",
    requirements: [
      "Titolo di Dottore di Ricerca e specializzazione di area medica in Psichiatria"
    ]
  },
  "mur-research-assignments-317744": {
    verificationUrl:
      "https://trasparenza.uniroma1.it/page/5/details/30709/ir-0226-selezione-pubblica-per-il-conferimento-di-n-1-incarico-di-ricerca-psic-04b-neuroscienze-umane-fondi-ateneo-delibere-sa-n-282026-e-cda-n-4526.html",
    summary:
      "L’incarico riguarda ricerca in psicologia clinica, forense e psicodiagnostica, con focus sulla valutazione della validità della risposta e degli stili di risposta; prevede progettazione di studi sperimentali e raccolta, gestione e analisi statistica dei dati.",
    duration: "12 mesi",
    salaryOrAmount: "€ 22.500,00 lordo dipendente",
    requirements: [
      "Titolo di Laurea Magistrale o a ciclo unico in Psicologia (LM-51), conseguito da non più di sei anni"
    ]
  },
  "mur-postdoc-assignments-318507": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/1-incarico-post-doc-dr-12972026",
    title: "Controllo di singoli atomi di stronzio in array di pinzette ottiche",
    department: "Dipartimento di Fisica e Astronomia",
    summary:
      "Sviluppo di metodi sperimentali per controllare singoli atomi di stronzio in array di pinzette ottiche, studiare l’eccitazione verso stati di Rydberg e ottimizzare imaging e raffreddamento ottico.",
    duration: "24 mesi",
    salaryOrAmount: "€ 29.162,20 lordo dipendente annuo"
  },
  "mur-postdoc-assignments-318513": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/1-incarico-post-doc-dr-12962026",
    title: "IA ed Extended Reality per valorizzare il patrimonio culturale",
    department: "Dipartimento di Ingegneria Civile e Ambientale",
    summary:
      "Sviluppo e sperimentazione di metodologie basate su intelligenza artificiale ed Extended Reality per comunicare e valorizzare il patrimonio culturale, inclusi MOOC su Moodle 5 nel progetto CHEDAR.",
    duration: "24 mesi",
    salaryOrAmount: "€ 29.162,20 lordo dipendente annuo"
  },
  "mur-research-contracts-318504": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/2-contratti-di-ricerca-dr-12982026",
    title: "Modelli ad agenti per le decisioni di iscrizione universitaria (AMUSED)",
    department: "Dipartimento di Scienze per l’Economia e l’Impresa",
    summary:
      "Ricerca nel progetto FIS AMUSED sulle decisioni di iscrizione universitaria e sulle dinamiche dei sistemi educativi, con analisi di politiche per accesso all’università, partecipazione all’istruzione terziaria e mobilità sociale.",
    duration: "24 mesi",
    salaryOrAmount: "€ 40.197,03 lordo dipendente annuo"
  },
  "mur-research-contracts-318506": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/2-contratti-di-ricerca-dr-12982026",
    title: "Modelli ad agenti per le decisioni di iscrizione universitaria (AMUSED)",
    department: "Dipartimento di Scienze per l’Economia e l’Impresa",
    summary:
      "Ricerca nel progetto FIS AMUSED sulle decisioni di iscrizione universitaria e sulle dinamiche dei sistemi educativi, con analisi di politiche per accesso all’università, partecipazione all’istruzione terziaria e mobilità sociale.",
    duration: "24 mesi",
    salaryOrAmount: "€ 40.197,03 lordo dipendente annuo"
  },
  "mur-research-contracts-318505": {
    verificationUrl:
      "https://www.unifi.it/it/ateneo/lavora-con-noi/reclutamento-bandi-di-concorso/1-contratto-di-ricerca-dr-13002026",
    title: "Analisi avanzata di segnali e immagini biomediche multimodali",
    department: "Dipartimento di Fisica e Astronomia",
    summary:
      "Sviluppo e validazione di metodi avanzati per elaborare dati biomedici multimodali, con particolare attenzione a imaging ottico da microscopia avanzata e segnali fisiologici, neurofisiologici e comportamentali.",
    duration: "24 mesi",
    salaryOrAmount: "€ 29.162,20 lordo dipendente annuo"
  },
  "mur-research-contracts-318761": {
    verificationUrl: "https://drive.google.com/file/d/1-Vn-ytsl0oxxpHqvjCsB2lZ_qx8XyMUX/view",
    title: "Biosensori per rilevare gli strigolattoni nelle piante sotto stress abiotico",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Sviluppo e ottimizzazione di biosensori degli strigolattoni in piante modello e pomodoro per studiare le risposte a stress idrico, osmotico e termico e a trattamenti chimici.",
    duration: "24 mesi"
  },
  "mur-research-contracts-318762": {
    verificationUrl: "https://drive.google.com/file/d/1-Vn-ytsl0oxxpHqvjCsB2lZ_qx8XyMUX/view",
    title: "Dati multisensore di Osservazione della Terra per il monitoraggio agroforestale",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Metodologie per integrare dati ottici, radar, termografici e fotogrammetrici nel monitoraggio agroforestale, con analisi e riduzione delle incertezze di misura.",
    duration: "24 mesi"
  },
  "mur-research-contracts-318763": {
    verificationUrl: "https://drive.google.com/file/d/1el-tIs2qKYOEqGqoxyldmvQ5EAhKo5R5/view",
    title: "Qualità tecnologica e salutistica nelle filiere cerealicole",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Strategie agronomiche e di filiera per migliorare la qualità tecnologica e salutistica dei cereali nell’ambito del progetto Langhe&OltrePO.",
    duration: "24 mesi"
  },
  "mur-research-contracts-318764": {
    verificationUrl: "https://drive.google.com/file/d/1el-tIs2qKYOEqGqoxyldmvQ5EAhKo5R5/view",
    title: "Sistemi colturali cerealicoli rigenerativi a residuo zero",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Studio e sviluppo di sistemi colturali cerealicoli rigenerativi a residuo zero nell’ambito del progetto ZeroRes.",
    duration: "24 mesi"
  },
  "mur-research-contracts-318765": {
    verificationUrl: "https://drive.google.com/file/d/1_hABZE2PrVMLImlY1AAd8ivEuC0YuR5w/view",
    title: "Biodiversità animale nelle risaie e nelle zone umide associate",
    department: "Dipartimento di Scienze della Vita e Biologia dei Sistemi",
    summary:
      "Monitoraggio della biodiversità animale negli agroecosistemi risicoli e nelle zone umide associate, usando uccelli e lepidotteri come indicatori ecologici.",
    duration: "24 mesi"
  },
  "mur-postdoc-assignments-318768": {
    verificationUrl: "https://drive.google.com/file/d/1GCM550nn7oRxC1f0aBFqKsGPlhZ2kfWr/view",
    title: "Trasferimenti di energia nelle onde interne oceaniche",
    department: "Dipartimento di Fisica",
    summary:
      "Sviluppo di tecniche analitiche e numeriche per studiare i trasferimenti di energia nelle onde interne oceaniche, con modelli ridotti basati anche su machine learning.",
    duration: "12 mesi"
  },
  "mur-postdoc-assignments-318769": {
    verificationUrl: "https://drive.google.com/file/d/1GCM550nn7oRxC1f0aBFqKsGPlhZ2kfWr/view",
    title: "Nocciolo Tonda Gentile più resistente agli stress",
    department: "Dipartimento di Scienze Agrarie, Forestali e Alimentari",
    summary:
      "Sviluppo di linee di nocciolo Tonda Gentile più tolleranti agli stress biotici e abiotici mediante individuazione dei geni bersaglio e tecniche CRISPR/Cas9.",
    duration: "12 mesi"
  },
  "mur-postdoc-assignments-318771": {
    verificationUrl: "https://drive.google.com/file/d/1GCM550nn7oRxC1f0aBFqKsGPlhZ2kfWr/view",
    title: "Conservazione e monitoraggio dei funghi nel progetto FunDive",
    department: "Dipartimento di Scienze della Vita e Biologia dei Sistemi",
    summary:
      "Conservazione e monitoraggio dei funghi con scienza cittadina e sequenziamento di campioni tipo, valutando anche gli effetti del clima e dei carichi di azoto.",
    duration: "12 mesi"
  },
  "mur-postdoc-assignments-318772": {
    verificationUrl: "https://drive.google.com/file/d/1GCM550nn7oRxC1f0aBFqKsGPlhZ2kfWr/view",
    title: "Fonti greco-latine per una nuova edizione di Crisippo",
    department: "Dipartimento di Studi Storici",
    summary:
      "Selezione, ricostruzione e interpretazione filosofica delle fonti greco-latine per una nuova edizione di Crisippo di Soli, con particolare attenzione alla logica.",
    duration: "18 mesi"
  },
  "mur-postdoc-assignments-318773": {
    verificationUrl: "https://drive.google.com/file/d/18DbTwyljiSxwXJjEIaXrNcU3WQRT3h50/view",
    title: "Accesso multilingue alla giurisprudenza europea con ECLI e IA",
    department: "Dipartimento di Giurisprudenza",
    summary:
      "Studio giuridico e regolatorio dell’accessibilità della giurisprudenza europea e sviluppo di ricerca multilingue con ECLI, NLP, indicizzazione semantica e traduzione assistita da IA.",
    duration: "12 mesi"
  }
};

export function applyVerifiedPositionEnrichment(position) {
  const enrichment = verifiedPositionEnrichments[position.id];
  const workLocation = verifiedWorkLocations[position.id];
  const verifiedLocation =
    !position.archivedAt &&
    workLocation &&
    workLocation.sourceUrl === position.sourceUrl &&
    position.location === "Frascati" &&
    workLocation.region === position.region
      ? workLocation
      : null;
  const enriched = enrichment || verifiedLocation
    ? { ...position, ...enrichment, ...verifiedLocation }
    : position;

  if (!needsContextualSummary(enriched)) return enriched;

  return {
    ...enriched,
    summary: buildSourceFieldSummary(enriched, { includeDuration: isBicoccaPostdocBoilerplate(enriched) })
  };
}

function isUrlOnly(value) {
  return /^https?:\/\/\S+$/i.test(String(value ?? "").trim());
}

function needsContextualSummary(position) {
  const summary = cleanText(position.summary);
  const title = cleanTopicTitle(position.title);
  return isUrlOnly(summary) ||
    (summary && title && normalizeForComparison(summary) === normalizeForComparison(title)) ||
    isBarePostdocSummary(position) ||
    isBicoccaPostdocBoilerplate(position);
}

function isBarePostdocSummary(position) {
  const title = cleanTopicTitle(position.title);
  return position.positionType === "Postdoc" &&
    /^incarico post-doc$/i.test(cleanText(position.summary)) &&
    title && !isGenericAdministrativeTitle(title);
}

function normalizeForComparison(value) {
  return cleanText(value).toLocaleLowerCase("it").replace(/[^a-z0-9à-ÿ]+/gi, " ").trim();
}

function buildSourceFieldSummary(position, { includeDuration = false } = {}) {
  const type = cleanText(position.positionType) || "Opportunità di ricerca";
  const institution = cleanText(position.institution) || "l’ente indicato nel bando";
  const sector = cleanText(position.ssd);
  const title = cleanTopicTitle(position.title);
  const parts = [`${type} presso ${institution}`];

  if (sector && sector !== "-") parts.push(`nel settore ${sector}`);
  if (title && !isGenericAdministrativeTitle(title)) parts.push(`sul tema “${title}”`);

  const duration = includeDuration ? cleanText(position.duration) : "";
  const deadline = formatItalianDate(position.deadline);
  return `${parts.join(" ")}.${duration && duration !== "Da bando ufficiale" ? ` Durata: ${duration}.` : ""}${deadline ? ` Scadenza per le candidature: ${deadline}.` : ""}`;
}

function isBicoccaPostdocBoilerplate(position) {
  const title = cleanText(position.title);
  const summary = cleanText(position.summary);
  const sector = cleanText(position.ssd);
  return cleanText(position.institution) === "Università degli Studi di Milano - Bicocca" &&
    position.positionType === "Postdoc" &&
    /^procedura selettiva per il conferimento di n\. 1 incarico post-doc$/i.test(title) &&
    /^selezione pubblica per il conferimento di n\. 1 incarico post-doc\b/i.test(summary) &&
    sector && sector !== "-";
}

function isGenericAdministrativeTitle(value) {
  return /^(procedura selettiva|selezione pubblica|procedura di selezione|avviso pubblico)\b/i.test(value);
}

function cleanText(value) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

function cleanTopicTitle(value) {
  return cleanText(value).replace(/^[“”"']+|[“”"']+$/g, "").trim();
}

function formatItalianDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cleanText(value));
  if (!match) return "";

  const months = [
    "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
    "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"
  ];
  const month = months[Number(match[2]) - 1];
  return month ? `${Number(match[3])} ${month} ${match[1]}` : "";
}
