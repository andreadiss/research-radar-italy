import assert from "node:assert/strict";
import test from "node:test";
import { doctoralCallUrl, doctoralCourses, doctoralIntake, positionTopicPresentation } from "../lib/position-topic.mjs";
import { readFileSync } from "node:fs";

test("OPENSPACE and Politics: distinguish scholarships, course languages and institutional closing times", () => {
  const rows = JSON.parse(readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  const venice = doctoralIntake(rows.find(p => p.id === "mur-doctorates-322364"));
  const politics = doctoralIntake(rows.find(p => p.id === "mur-doctorates-322363"));
  assert.equal(venice.time, "13:00");
  assert.match(venice.preview, /4 posti con borsa e 2 senza.*13:00/);
  assert.equal(venice.language, "Italiano");
  assert.equal(venice.options.length, 3);
  assert.match(venice.funding, /16\.243,00 € lordi annui/);
  assert.equal(politics.time, "16:00");
  assert.equal(politics.language, "Inglese");
  assert.match(politics.options[0], /5 borse ordinarie da 16\.243,00 €/);
  assert.match(politics.options[1], /1 borsa maggiorata da 22\.171,88 €/);
});

test("never transfer call details to changed, archived or unrelated doctoral records", () => {
  const rows = JSON.parse(readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  assert.equal(doctoralIntake(rows.find(p => p.id === "mur-doctorates-321863")), null);
  for (const id of ["mur-doctorates-322363", "mur-doctorates-322364"]) {
    const row = rows.find(p => p.id === id);
    for (const key of ["id", "title", "summary", "deadline", "publishedAt", "institution", "positionType", "sourceUrl", "archivedAt", "salaryOrAmount", "duration", "language", "location", "ssd", "gsd"]) {
      assert.equal(doctoralIntake({ ...row, [key]: "different" }), null, key);
    }
  }
});

test("UniPG: four courses share one call for five places; fail closed on changed evidence", () => {
  const rows = JSON.parse(readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  const row = rows.find(item => item.id === "mur-doctorates-322123");
  assert.deepEqual(doctoralCourses(row).map(({ code, places }) => [code, places]),
    [["DR202", 1], ["DR209", 1], ["DR210", 2], ["DR211", 1]]);
  for (const key of ["id", "title", "deadline", "publishedAt", "institution", "positionType", "summary", "sourceUrl", "archivedAt"]) {
    assert.equal(doctoralCourses({ ...row, [key]: "different" }), null, key);
  }
});

test("link only verified doctoral records to the university call, never infer an annex", () => {
  const rows = JSON.parse(readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  const row = rows.find(item => item.id === "mur-doctorates-321697");
  assert.equal(doctoralCallUrl(row), "https://www.polimi.it/dottorato/futuri-dottorandi/ammissione/bandi-e-posizioni-aperte/ciclo-42/3-bando");
  for (const key of ["deadline", "institution", "positionType", "summary", "sourceUrl"]) {
    assert.equal(doctoralCallUrl({ ...row, [key]: "different" }), null, key);
  }
  assert.equal(doctoralCallUrl({ ...row, id: "mur-doctorates-321666",
    sourceUrl: row.sourceUrl.replace("321697", "321666") }), null);
});

test("labels only the complete doctoral admission template, not a mixed project description", () => {
  const procedure = "L'ammissione al corso di Dottorato con relativa borsa a tema sara' decisa sulla base della valutazione del curriculum di studi e dei titoli di studio, della lettera di motivazione e di un elaborato illustrativo dello sviluppo di una possibile ricerca di dottorato, che i candidati invieranno contestualmente alla loro iscrizione al concorso";
  assert.deepEqual(positionTopicPresentation("ELECTRONICS", procedure), {
    label: "Procedura di ammissione", text: procedure
  });
  assert.equal(positionTopicPresentation("ELECTRONICS", procedure, false).label, "Argomento o descrizione del bando");
  const mixed = procedure + ". Il progetto studia sensori ottici.";
  assert.deepEqual(positionTopicPresentation("ELECTRONICS", mixed), {
    label: "Argomento o descrizione del bando", text: mixed
  });
});

test("keeps a substantive source description", () => {
  assert.deepEqual(
    positionTopicPresentation(
      "Analisi di sistemi complessi",
      "Il progetto studia nuovi metodi per analizzare sistemi complessi."
    ),
    {
      label: "Argomento o descrizione del bando",
      text: "Il progetto studia nuovi metodi per analizzare sistemi complessi."
    }
  );
});

test("uses the official title when the description is only procedural", () => {
  assert.deepEqual(
    positionTopicPresentation(
      "SMART-SLD: approcci multidisciplinari per studenti con disturbi specifici dell'apprendimento",
      "Procedura di selezione per il conferimento di n. 1 incarico post-doc."
    ),
    {
      label: "Argomento dal titolo ufficiale",
      text: "SMART-SLD: approcci multidisciplinari per studenti con disturbi specifici dell'apprendimento"
    }
  );
});

test("uses an explicitly quoted official project title in a procedural description", () => {
  assert.deepEqual(
    positionTopicPresentation(
      "Selezione pubblica per n. 1 incarico post-doc",
      "Selezione pubblica nell’ambito del progetto dal titolo “Altermagnetism: a promising landscape for future technology” – acronimo MARGARET."
    ),
    {
      label: "Argomento dal progetto ufficiale",
      text: "Altermagnetism: a promising landscape for future technology"
    }
  );
});

test("does not infer a topic from an unquoted project reference", () => {
  assert.deepEqual(
    positionTopicPresentation(
      "Selezione pubblica per n. 1 incarico post-doc",
      "Selezione pubblica finanziata nell’ambito del progetto MARGARET."
    ),
    {
      label: "Argomento",
      text: "Non specificato nella descrizione MUR disponibile; consulta il bando ufficiale."
    }
  );
});

test("signals when neither description nor title specifies a topic", () => {
  assert.deepEqual(
    positionTopicPresentation(
      "Procedura selettiva per una posizione RTT",
      "Selezione pubblica per il reclutamento di un ricercatore."
    ),
    {
      label: "Argomento",
      text: "Non specificato nella descrizione MUR disponibile; consulta il bando ufficiale."
    }
  );
});

test("does not present an administrative professor title as a research topic", () => {
  assert.deepEqual(
    positionTopicPresentation(
      "n.1 professoressa/professore associata/o, finanziato dalla RAS - GSD 13/ECON-07",
      "Procedura selettiva per la copertura di un posto."
    ),
    {
      label: "Argomento",
      text: "Non specificato nella descrizione MUR disponibile; consulta il bando ufficiale."
    }
  );
});

test("does not present an administrative research-contract title as a topic", () => {
  assert.deepEqual(
    positionTopicPresentation(
      "n. 3 contratti di ricerca art. 22",
      "Bando di selezione per il conferimento di contratti di ricerca."
    ),
    {
      label: "Argomento",
      text: "Non specificato nella descrizione MUR disponibile; consulta il bando ufficiale."
    }
  );
});
