import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { applyVerifiedPositionEnrichment } from "../lib/verified-position-enrichments.mjs";

test("IBBC: do not present the funder's city or the project name as the workplace", () => {
  const rows = JSON.parse(fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  const raw = { ...rows.find(p => p.id === "mur-research-contracts-322305"), archivedAt: null };
  const verified = applyVerifiedPositionEnrichment(raw);
  assert.equal(verified.institution, "CNR – Istituto di Biochimica e Biologia Cellulare");
  assert.equal(verified.location, "Sede da verificare");
  assert.equal(verified.region, "Italia");
  assert.equal(verified.duration, raw.duration);
  for (const key of ["archivedAt", "sourceUrl", "institution", "title", "location", "deadline", "duration"]) {
    const changed = { ...raw, [key]: "other" };
    assert.deepEqual(applyVerifiedPositionEnrichment(changed), changed);
  }
});

test("UniCal 322306: monthly payment is not the term of the assignment", () => {
  const rows = JSON.parse(fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  const row = rows.find(p => p.id === "mur-research-assignments-322306");
  const verified = applyVerifiedPositionEnrichment(row);
  assert.equal(verified.duration, "12 mesi");
  assert.equal(verified.region, "Calabria");
  assert.equal(verified.title, row.title);
  for (const key of ["archivedAt", "deadline", "duration", "title", "sourceUrl", "institution"]) {
    const changed = { ...row, [key]: "other" };
    assert.deepEqual(applyVerifiedPositionEnrichment(changed), changed);
  }
});

test("18 December: distinguish workplaces from funders and durations from payment intervals", () => {
  const rows = JSON.parse(fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  for (const [id, fields] of Object.entries({
    "mur-research-contracts-322227": { location: "Arcavacata di Rende (CS)", duration: "24 mesi", region: "Calabria" },
    "mur-research-contracts-322183": { location: "Sede da verificare", region: "Italia" },
    "mur-research-contracts-322225": { region: "Lombardia" },
    "mur-postdoc-assignments-322226": { duration: "18 mesi" },
    "mur-postdoc-assignments-322229": { duration: "12 mesi" }
  })) {
    const row = rows.find(p => p.id === id);
    const result = applyVerifiedPositionEnrichment(row);
    for (const [key, value] of Object.entries(fields)) assert.equal(result[key], value, id);
    for (const key of ["archivedAt", "sourceUrl", "title", "duration", "location", "deadline"]) {
      const changed = { ...row, [key]: "changed" };
      assert.deepEqual(applyVerifiedPositionEnrichment(changed), changed, id);
    }
  }
});

test("enriches the verified Sapienza postdoc with official details", () => {
  const position = applyVerifiedPositionEnrichment({
    id: "mur-postdoc-assignments-317743",
    summary: "Incarico post-doc MEDS-11/A",
    duration: "Da bando ufficiale",
    salaryOrAmount: "Da bando ufficiale",
    requirements: ["Requisiti indicati nel bando ufficiale"]
  });

  assert.equal(position.duration, "12 mesi");
  assert.equal(position.salaryOrAmount, "€ 39.224,28 lordo dipendente");
  assert.match(position.summary, /disturbo ossessivo-compulsivo/);
  assert.deepEqual(position.requirements, [
    "Titolo di Dottore di Ricerca e specializzazione di area medica in Psichiatria"
  ]);
  assert.equal(position.verificationUrl, "https://web.uniroma1.it/trasparenza/bando/246703_ipd-01/26");
});

test("enriches the verified Sapienza research assignment with official details", () => {
  const position = applyVerifiedPositionEnrichment({
    id: "mur-research-assignments-317744",
    summary: "Incarico di ricerca PSIC-04/B",
    duration: "Da bando ufficiale",
    salaryOrAmount: "Da bando ufficiale",
    requirements: ["Requisiti indicati nel bando ufficiale"]
  });

  assert.equal(position.duration, "12 mesi");
  assert.equal(position.salaryOrAmount, "€ 22.500,00 lordo dipendente");
  assert.match(position.summary, /psicologia clinica, forense e psicodiagnostica/);
  assert.deepEqual(position.requirements, [
    "Titolo di Laurea Magistrale o a ciclo unico in Psicologia (LM-51), conseguito da non più di sei anni"
  ]);
  assert.match(position.verificationUrl, /details\/30709\/ir-0226/);
});

test("leaves every non-target position unchanged", () => {
  const position = { id: "mur-postdoc-assignments-other", summary: "Originale" };
  assert.equal(applyVerifiedPositionEnrichment(position), position);
});

test("replaces the ten verified UniTo placeholders with distinct research topics", () => {
  const positions = JSON.parse(
    fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url), "utf8")
  );
  const ids = [
    "mur-research-contracts-318761",
    "mur-research-contracts-318762",
    "mur-research-contracts-318763",
    "mur-research-contracts-318764",
    "mur-research-contracts-318765",
    "mur-postdoc-assignments-318768",
    "mur-postdoc-assignments-318769",
    "mur-postdoc-assignments-318771",
    "mur-postdoc-assignments-318772",
    "mur-postdoc-assignments-318773"
  ];
  const enriched = ids.map((id) => applyVerifiedPositionEnrichment(positions.find((position) => position.id === id)));

  assert.equal(enriched.length, 10);
  assert.ok(enriched.every((position) => position && !/^V\. BANDO\b/i.test(position.summary)));
  assert.equal(new Set(enriched.map((position) => position.title)).size, 10);
  assert.ok(enriched.every((position) => position.verificationUrl && position.department !== "Da bando ufficiale"));
  assert.match(enriched.find((position) => position.id.endsWith("318772")).summary, /Crisippo di Soli/);
  assert.match(enriched.find((position) => position.id.endsWith("318773")).summary, /ECLI, NLP/);
});

test("replaces a URL-only summary with verified source fields", () => {
  const position = applyVerifiedPositionEnrichment({
    id: "mur-fixed-term-researchers-example",
    title: "Procedura selettiva per un ricercatore in tenure track",
    institution: "Università di Esempio",
    positionType: "RTT",
    ssd: "IBIO-01/A - Bioingegneria",
    deadline: "2026-10-05",
    summary: "https://www.example.edu/concorsi"
  });

  assert.equal(
    position.summary,
    "RTT presso Università di Esempio nel settore IBIO-01/A - Bioingegneria. Scadenza per le candidature: 5 ottobre 2026."
  );
});

test("keeps a substantive title when an official description is only a URL", () => {
  const position = applyVerifiedPositionEnrichment({
    id: "mur-research-assignments-example",
    title: "Analisi di sistemi complessi",
    institution: "Università di Esempio",
    positionType: "Incarico di ricerca",
    ssd: "-",
    deadline: "2026-10-14",
    summary: "https://www.example.edu/bando"
  });

  assert.equal(
    position.summary,
    "Incarico di ricerca presso Università di Esempio sul tema “Analisi di sistemi complessi”. Scadenza per le candidature: 14 ottobre 2026."
  );
});

test("replaces a title-only administrative summary without repeating the title", () => {
  const position = applyVerifiedPositionEnrichment({
    id: "mur-fixed-term-researchers-title-only",
    title: "Selezione pubblica per il reclutamento di n. 1 Ricercatore a tempo determinato",
    institution: "Università di Ferrara",
    positionType: "RTT",
    ssd: "IIND-07/B - Fisica tecnica ambientale",
    deadline: "2026-10-05",
    summary: "Selezione pubblica per il reclutamento di n. 1 Ricercatore a tempo determinato."
  });

  assert.equal(
    position.summary,
    "RTT presso Università di Ferrara nel settore IIND-07/B - Fisica tecnica ambientale. Scadenza per le candidature: 5 ottobre 2026."
  );
});

test("adds context to a substantive title-only summary", () => {
  const position = applyVerifiedPositionEnrichment({
    id: "mur-postdoc-assignments-title-only",
    title: "Analisi dati ecologici spaziali",
    institution: "Sapienza Università di Roma",
    positionType: "Postdoc",
    ssd: "BIOS-03/A - Zoologia",
    deadline: "2026-10-07",
    summary: "Analisi dati ecologici spaziali."
  });

  assert.equal(
    position.summary,
    "Postdoc presso Sapienza Università di Roma nel settore BIOS-03/A - Zoologia sul tema “Analisi dati ecologici spaziali”. Scadenza per le candidature: 7 ottobre 2026."
  );
});

test("replaces a bare postdoc label with its verified topic and sector", () => {
  const position = applyVerifiedPositionEnrichment({
    id: "mur-postdoc-assignments-udine",
    title: "Developing chromosome transplant technologies towards universal cell therapies”",
    institution: "Università degli Studi di Udine",
    positionType: "Postdoc",
    ssd: "BIOS-07/A - Biochimica",
    deadline: "2026-10-20",
    summary: "Incarico post-doc"
  });

  assert.equal(
    position.summary,
    "Postdoc presso Università degli Studi di Udine nel settore BIOS-07/A - Biochimica sul tema “Developing chromosome transplant technologies towards universal cell therapies”. Scadenza per le candidature: 20 ottobre 2026."
  );
});

test("does not replace a bare postdoc label when the title is administrative", () => {
  const position = {
    id: "mur-postdoc-assignments-generic",
    title: "Selezione pubblica per incarichi post-doc",
    institution: "Università di Esempio",
    positionType: "Postdoc",
    ssd: "BIOS-07/A - Biochimica",
    deadline: "2026-10-20",
    summary: "Incarico post-doc"
  };

  assert.equal(applyVerifiedPositionEnrichment(position), position);
});

test("replaces Bicocca postdoc boilerplate with sector and duration", () => {
  const position = applyVerifiedPositionEnrichment({
    id: "mur-postdoc-assignments-316864",
    title: "procedura selettiva per il conferimento di n. 1 incarico post-doc",
    institution: "Università degli Studi di Milano - Bicocca",
    positionType: "Postdoc",
    ssd: "BIOS-15/A - Microbiologia",
    duration: "12 mesi",
    deadline: "2026-10-10",
    summary: "Selezione pubblica per il conferimento di n. 1 incarico post-doc, ai sensi dell’art. 22 bis della Legge 240/2010"
  });

  assert.equal(
    position.summary,
    "Postdoc presso Università degli Studi di Milano - Bicocca nel settore BIOS-15/A - Microbiologia. Durata: 12 mesi. Scadenza per le candidature: 10 ottobre 2026."
  );
});

test("does not rewrite similar boilerplate from an unverified institution", () => {
  const position = {
    id: "mur-postdoc-assignments-other-institution",
    title: "procedura selettiva per il conferimento di n. 1 incarico post-doc",
    institution: "Altra Università",
    positionType: "Postdoc",
    ssd: "BIOS-15/A - Microbiologia",
    duration: "12 mesi",
    deadline: "2026-10-10",
    summary: "Selezione pubblica per il conferimento di n. 1 incarico post-doc, ai sensi dell’art. 22 bis della Legge 240/2010"
  };

  assert.equal(applyVerifiedPositionEnrichment(position), position);
});

test("enriches only the two verified Florence postdoc procedures", () => {
  const positions = JSON.parse(
    fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url), "utf8")
  );
  const ids = ["mur-postdoc-assignments-318507", "mur-postdoc-assignments-318513"];
  const enriched = ids.map((id) => applyVerifiedPositionEnrichment(positions.find((position) => position.id === id)));

  assert.deepEqual(enriched.map((position) => position.id), ids);
  assert.ok(enriched.every((position) => position.duration === "24 mesi"));
  assert.ok(enriched.every((position) => position.salaryOrAmount === "€ 29.162,20 lordo dipendente annuo"));
  assert.ok(enriched.every((position) => !/^selezione pubblica/i.test(position.title)));
  assert.ok(enriched.every((position) => !/^selezione pubblica/i.test(position.summary)));
  assert.ok(enriched.every((position) => position.verificationUrl.startsWith("https://www.unifi.it/")));
});

test("enriches the verified Milan STAR-Plants postdoc without changing unsupported fields", () => {
  const positions = JSON.parse(
    fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url), "utf8")
  );
  const source = positions.find((position) => position.id === "mur-postdoc-assignments-318767");
  const enriched = applyVerifiedPositionEnrichment(source);

  assert.match(enriched.title, /STAR-Plants/);
  assert.match(enriched.summary, /apomissia/i);
  assert.equal(enriched.department, "Dipartimento di Bioscienze");
  assert.equal(enriched.duration, source.duration);
  assert.equal(enriched.salaryOrAmount, source.salaryOrAmount);
  assert.equal(enriched.verificationUrl, "https://expertise.unimi.it/resource/orgunit/5804");
});

test("enriches the three verified Florence research contracts without guessing the ECON sub-selection", () => {
  const positions = JSON.parse(
    fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url), "utf8")
  );
  const ids = [
    "mur-research-contracts-318504",
    "mur-research-contracts-318505",
    "mur-research-contracts-318506"
  ];
  const enriched = ids.map((id) => applyVerifiedPositionEnrichment(positions.find((position) => position.id === id)));
  const economics = enriched.filter((position) => position.ssd.startsWith("ECON-03/A"));
  const physics = enriched.find((position) => position.ssd.startsWith("PHYS-03/A"));

  assert.deepEqual(enriched.map((position) => position.id), ids);
  assert.ok(enriched.every((position) => position.duration === "24 mesi"));
  assert.ok(enriched.every((position) => !/^selezione pubblica/i.test(position.title)));
  assert.ok(enriched.every((position) => !/^selezione pubblica/i.test(position.summary)));
  assert.ok(enriched.every((position) => position.verificationUrl.startsWith("https://www.unifi.it/")));
  assert.equal(economics.length, 2);
  assert.equal(economics[0].title, economics[1].title);
  assert.match(economics[0].summary, /AMUSED/);
  assert.match(physics.title, /segnali e immagini biomediche multimodali/i);
});

test("no generated position is published with a URL-only or title-only summary", () => {
  const positions = JSON.parse(
    fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url), "utf8")
  );
  const urlOnly = (value) => /^https?:\/\/\S+$/i.test(String(value ?? "").trim());
  const normalize = (value) => String(value ?? "").toLocaleLowerCase("it").replace(/[^a-z0-9à-ÿ]+/gi, " ").trim();
  const titleOnly = (position) => normalize(position.summary) && normalize(position.summary) === normalize(position.title);
  const affected = positions.filter((position) => urlOnly(position.summary) || titleOnly(position));

  assert.deepEqual(
    affected
      .map(applyVerifiedPositionEnrichment)
      .filter((position) => urlOnly(position.summary) || titleOnly(position)),
    []
  );
});

test("the verified Bicocca postdoc group retains distinct context after sync", () => {
  const positions = JSON.parse(
    fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url), "utf8")
  );
  const affected = positions.filter((position) =>
    position.institution === "Università degli Studi di Milano - Bicocca" &&
    position.positionType === "Postdoc" &&
    /^procedura selettiva per il conferimento di n\. 1 incarico post-doc$/i.test(position.title) &&
    position.deadline === "2026-10-10" &&
    position.ssd && position.ssd !== "-"
  );

  assert.ok(affected.map(applyVerifiedPositionEnrichment).every((position) =>
    position.summary.includes(position.ssd) && position.summary.includes(position.duration)
  ));
});

test("bare postdoc summaries retain verified topic context after sync", () => {
  const positions = JSON.parse(
    fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url), "utf8")
  );
  const affected = positions.filter((position) =>
    position.positionType === "Postdoc" &&
    /^incarico post-doc$/i.test(String(position.summary ?? "").trim())
  );

  assert.ok(affected.map(applyVerifiedPositionEnrichment).every((position) =>
    position.summary.includes(position.title) && position.summary.includes(position.ssd)
  ));
});

test("17 December: verified workplaces and contract durations require unchanged evidence", () => {
  const rows = JSON.parse(fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  for (const [id, location, region, duration] of [
    [322151, "Firenze", "Toscana"], [322153, "Roma", "Lazio"],
    [322148, "Rende", "Calabria", "12 mesi"], [322150, "Rende", "Calabria", "12 mesi"],
    [322152, "Roma", "Lazio", "12 mesi"], [322158, "Roma", "Lazio", "24 mesi"],
    [322172, "Roma", "Lazio", "12 mesi"]
  ]) {
    const row = rows.find(item => item.id.endsWith("-" + id));
    const result = applyVerifiedPositionEnrichment(row);
    assert.deepEqual([result.location, result.region, result.duration], [location, region, duration ?? row.duration]);
    assert.equal(result.title, row.title);
    assert.equal(result.sourceUrl, row.sourceUrl);
    for (const field of ["sourceUrl", "title", "deadline", "location", "region", "archivedAt", duration ? "duration" : "summary"]) {
      const changed = { ...row, [field]: "changed" };
      assert.deepEqual(applyVerifiedPositionEnrichment(changed), changed, row.id + " " + field);
    }
  }
});

test("uses the verified INFN work site, not the funder's city, for specific calls", () => {
  const cases = [
    ["mur-postdoc-assignments-321529", "incarichipostdoc.php", "Catania", "Sicilia", "29403"],
    ["mur-research-assignments-321025", "incarichidiricerca.php", "Lecce", "Puglia", "29373"],
    ["mur-research-assignments-321408", "incarichidiricerca.php", "Bari", "Puglia", "29381"]
  ];
  for (const [id, endpoint, city, region, pdf] of cases) {
    const sourceUrl = `https://bandi.mur.gov.it/${endpoint}/public/fellowship/id_fellow/${id.split("-").pop()}`;
    const current = { id, sourceUrl, location: "Frascati", region, title: "Titolo ufficiale" };
    const position = applyVerifiedPositionEnrichment(current);
    assert.equal(position.location, city);
    assert.equal(position.region, region);
    assert.equal(position.sourceUrl, sourceUrl);
    assert.equal(position.title, current.title);
    assert.equal(position.verificationUrl, `https://jobs.dsi.infn.it/borseassegni/pdf/getfile.php?filename=${pdf}.pdf`);
    for (const alternate of [
      { ...current, archivedAt: "2027-01-01" },
      { ...current, sourceUrl: "https://example.org/" },
      { ...current, region: "Lazio" },
      { ...current, id: "mur-postdoc-assignments-other" },
      { ...current, location: city }
    ]) {
      assert.equal(applyVerifiedPositionEnrichment(alternate), alternate);
    }
  }
});

test("24 December: verified QA corrections are limited to the exact active call", async () => {
  const { verifiedDeadlineTime, matchesVerifiedCall } = await import("../lib/verified-position-enrichments.mjs");
  const rows = JSON.parse(fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  const cases = [
    ["mur-research-contracts-322077", { duration: "24 mesi" }, "13:00"],
    ["mur-research-assignments-322385", { duration: "24 mesi" }, "13:00"],
    ["mur-research-assignments-322383", { location: "Firenze", region: "Toscana", duration: "12 mesi" }, "24:00"],
    ["mur-doctorates-321281", { region: "Sardegna", publishedAt: "2026-12-01" }, "17:00"],
    ["mur-fixed-term-researchers-154904", { publishedAt: "2026-12-01", duration: "6 anni" }, null],
    ["mur-research-assignments-322237", { discipline: "Matematica, fisica e chimica", duration: "12 mesi" }, null],
    ["mur-research-contracts-320648", { discipline: "Ambiente, agraria e veterinaria" }, null],
    ["mur-research-assignments-322388", { location: "Sesto Fiorentino" }, null],
    ["mur-professor-calls-155643", { region: "Molise" }, null],
    ["mur-research-assignments-322406", { region: "Calabria", duration: "18 mesi" }, null],
    ["mur-research-assignments-322424", { location: "Sede da verificare", discipline: "Filosofia, storia, lingue e pedagogia" }, null],
    ["mur-postdoc-assignments-322075", {}, "13:00"],
    ["mur-research-contracts-322397", { department: "Dipartimento di Scienze Aziendali" }, "12:00"]
  ];
  for (const [id,fields,time] of cases) {
    const raw = rows.find(row=> row.id===id);
    assert.ok(raw, id);
    const correct=applyVerifiedPositionEnrichment(raw);
    assert.ok(matchesVerifiedCall(correct), id);
    for(const [k,v] of Object.entries(fields)) assert.equal(correct[k],v,id+' '+k);
    assert.equal(correct.title,raw.title,id);
    assert.equal(correct.sourceUrl,raw.sourceUrl,id);
    assert.equal(verifiedDeadlineTime(correct),time,id);
    assert.equal(verifiedDeadlineTime(JSON.parse(JSON.stringify(correct))),time,id);
    for(const key of ["sourceUrl","title","deadline","publishedAt","salaryOrAmount","summary","archivedAt"]){
      const changed={...raw,[key]:"changed"};assert.deepEqual(applyVerifiedPositionEnrichment(changed),changed,id+" "+key);
      assert.equal(verifiedDeadlineTime({...correct,[key]:"changed"}),null,id+" "+key);
    }
  }
  assert.match(applyVerifiedPositionEnrichment(rows.find(row=>row.id==="mur-postdoc-assignments-322075")).summary,/19 incarichi/);
});

test("27 December: valid Cagliari rectification and Parma contract are specific to their source", async () => {
  const { verifiedDeadlineTime, matchesVerifiedCall } = await import("../lib/verified-position-enrichments.mjs");
  const rows = JSON.parse(fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  for (const [id, duration, time, url] of [
    ["mur-doctorates-321300", "3 anni (XLII ciclo)", "17:00", "https://www.conservatoriocagliari.it/ricerca/dottorati.html"],
    ["mur-research-contracts-322445", "24 mesi", "23:59", "https://www.unipr.it/sites/default/files/2026-12/2026cdr015%20Bando%20di%20selezione-prot.pdf"]
  ]) {
    const raw = rows.find(row=>row.id===id);
    const correct = applyVerifiedPositionEnrichment(raw);
    assert.ok(matchesVerifiedCall(correct), id);
    assert.equal(correct.title, raw.title);
    assert.equal(correct.summary, raw.summary);
    assert.equal(correct.duration, duration);
    assert.equal(correct.verificationUrl, url);
    assert.equal(verifiedDeadlineTime(JSON.parse(JSON.stringify(correct))), time);
    for (const key of ["title","summary","sourceUrl","deadline","salaryOrAmount","verificationUrl","archivedAt"]) {
      const changed = {...raw,[key]:"changed"};
      assert.deepEqual(applyVerifiedPositionEnrichment(changed),changed,key);
      assert.equal(verifiedDeadlineTime({...correct,[key]:"changed"}),null,key);
    }
    if (id.endsWith("321300")) assert.match(correct.requirements.join(" "), /rettifica del 13 dicembre 2026 proroga il pagamento del contributo al 31 dicembre/);
    if (id.endsWith("322445")) assert.equal(correct.location,"Parma e Trento");
  }
});

test("25 December: UniBo 322054 department, title and noon deadline match official notice", async () => {
  const { verifiedDeadlineTime, matchesVerifiedCall } = await import("../lib/verified-position-enrichments.mjs");
  const rows = JSON.parse(fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  const raw = rows.find(row=> row.id==="mur-postdoc-assignments-322054");
  const c = applyVerifiedPositionEnrichment(raw);
  assert.match(c.title,/Dipartimento di Architettura/);
  assert.doesNotMatch(c.title,/Fisica/);
  assert.equal(c.department,"Dipartimento di Architettura");
  assert.equal(c.duration,"24 mesi");
  assert.equal(c.sourceUrl,raw.sourceUrl);
  assert.equal(verifiedDeadlineTime(c),"12:00");
  assert.equal(verifiedDeadlineTime(JSON.parse(JSON.stringify(c))),"12:00");
  assert.ok(matchesVerifiedCall(c));
  for (const k of ["sourceUrl","title","deadline","summary","salaryOrAmount","archivedAt"]) {
    const changed={...raw,[k]:"changed"};
    assert.deepEqual(applyVerifiedPositionEnrichment(changed),changed,k);
    assert.equal(verifiedDeadlineTime({...c,[k]:"changed"}),null,k);
  }
  const adjacent=rows.find(row=>row.id==="mur-postdoc-assignments-322048");
  assert.equal(applyVerifiedPositionEnrichment(adjacent).id,adjacent.id);
  assert.notEqual(applyVerifiedPositionEnrichment(adjacent).verificationUrl,c.verificationUrl);
});

test("29 December: UniBo DISI calls preserve source text and expose the exact noon deadline", async () => {
  const { verifiedDeadlineTime, matchesVerifiedCall } = await import("../lib/verified-position-enrichments.mjs");
  const rows = JSON.parse(fs.readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  for (const [id, url, duration] of [
  [
    "mur-research-contracts-322160",
    "https://bandi.unibo.it/s/apos7/procedura-di-valutazione-comparativa-per-titoli-e-colloquio-per-il-conferimento-di-n-1-contratto-di-ricerca-presso-il-dipartimento-di-informatica-scienza-e-ingegneria-ssd-iinf-05-a-gsd-09-iinf-05-cod-pica-contratti2026-64",
    "24 mesi"
  ],
  [
    "mur-postdoc-assignments-322047",
    "https://bandi.unibo.it/s/apos7/procedura-di-valutazione-comparativa-per-titoli-e-colloquio-per-il-conferimento-di-n-1-incarico-post-doc-presso-il-dipartimento-di-informatica-scienza-e-ingegneria-ssd-iinf-05-a-gsd-09-iinf-05-cod-pica-incarichipd2026-94",
    "12 mesi"
  ]
]) {
    const raw = rows.find(row=>row.id===id);
    assert.ok(raw, id);
    const correct = applyVerifiedPositionEnrichment(raw);
    assert.ok(matchesVerifiedCall(correct), id);
    assert.equal(correct.title, raw.title);
    assert.equal(correct.summary, raw.summary);
    assert.equal(correct.sourceUrl, raw.sourceUrl);
    assert.equal(correct.deadline, raw.deadline);
    assert.equal(correct.duration, duration);
    assert.equal(correct.verificationUrl, url);
    assert.equal(correct.department, "Dipartimento di Informatica - Scienza e Ingegneria");
    assert.equal(verifiedDeadlineTime(JSON.parse(JSON.stringify(correct))), "12:00");
    for (const key of ["title","summary","sourceUrl","institution","department","deadline","salaryOrAmount","duration","verificationUrl","archivedAt"]) {
      const changed = {...raw,[key]:"changed"};
      assert.deepEqual(applyVerifiedPositionEnrichment(changed), changed, key);
      assert.equal(verifiedDeadlineTime({...correct,[key]:"changed"}), null, key);
    }
  }
});
