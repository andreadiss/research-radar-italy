import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { withDoctoralSubmission } from "../lib/doctoral-submission.mjs";

const row = {
  "id": "mur-doctorates-321281",
  "title": "BANDO DI CONCORSO PER L’AMMISSIONE AL CORSO DI DOTTORATO IN “LA COMPOSIZIONE MUSICALE COME ECOSISTEMA SONORO: PROCESSI CREATIVI TRA SCRITTURA STRUMENTALE, TECNOLOGIE DIGITALI E INTELLIGENZA ARTIFICIALE” (DOT2684YBC)",
  "institution": "MUR e Conservatorio di Musica di Cagliari",
  "location": "Cagliari",
  "region": "Sicilia",
  "positionType": "PhD",
  "ssd": "- Composizione",
  "deadline": "2026-12-31",
  "publishedAt": "2026-12-31",
  "sourceUrl": "https://bandi.mur.gov.it/doctorate.php/public/fellowship/id_fellow/321281",
  "summary": "È indetta la procedura selettiva per l’ammissione al corso di dottorato di ricerca AFAM in “La composizione musicale come ecosistema sonoro: processi creativi tra scrittura strumentale, tecnologie digitali e intelligenza artificiale” (DOT2684YBC), XLII Ciclo (2026/2027 – 2028/2029), con sede amministrativa presso il Conservatorio di Musica “Giovanni Pierluigi da Palestrina” di Cagliari. Il corso di dottorato è istit...",
  "requirements": [
    "protocollo@conservatoriocagliari.eu"
  ]
};

test("Cagliari 150/2026: PEC deadline, publication and requirements stay distinct", () => {
  const view = withDoctoralSubmission(Object.freeze(row));
  assert.equal(view.publishedAt, "2026-12-01");
  assert.equal(view.region, "Sardegna");
  assert.equal(view.deadline, row.deadline);
  assert.equal(view.submission.time, "17:00");
  assert.equal(new Date(view.submission.closesAt).toISOString(), "2026-12-31T16:00:00.000Z");
  assert.equal(view.submission.pec, row.requirements[0]);
  assert.match(view.requirements[0], /art\. 2/);
  assert.equal(view.verificationUrl, "https://www.conservatoriocagliari.it/download/p1k8ol8gd8188j14puomi1p9mlan3.pdf");
  assert.equal(view.sourceUrl, row.sourceUrl);
  assert.equal(withDoctoralSubmission(view), view);
});

test("no carry-over to changed evidence, archived records or another call", () => {
  for (const key of [...Object.keys(row), "archivedAt"]) {
    const changed = { ...row, [key]: "different" };
    assert.equal(withDoctoralSubmission(changed), changed, key);
  }
  const rows = JSON.parse(readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
  for (const other of rows.filter(p => p.id !== row.id)) {
    assert.equal(withDoctoralSubmission(other), other, other.id);
  }
});
