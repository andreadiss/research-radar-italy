import test from "node:test";
import assert from "node:assert/strict";
import { positionTitleContext } from "../lib/position-title-context.mjs";

test("distinguishes otherwise identical active doctoral records only by validated MUR reference", () => {
  const record = number => ({
    id: `mur-doctorates-${number}`, title: "ELECTRONICS", positionType: "PhD",
    institution: "Politecnico di Milano", location: "Milano", deadline: "2027-01-14",
    summary: "Ammissione", discipline: "Altro", ssd: "-",
    sourceUrl: `https://bandi.mur.gov.it/doctorate.php/public/fellowship/id_fellow/${number}`
  });
  const a = record(321697), b = record(321698);
  assert.deepEqual(positionTitleContext(a, [a, b]), {
    heading: "ELECTRONICS — MUR 321697", metadataSubject: "ELECTRONICS", murReference: "MUR 321697"
  });
  assert.equal(positionTitleContext(b, [a, b]).heading, "ELECTRONICS — MUR 321698");
  assert.equal(positionTitleContext(a, [b]).heading, a.title);
  for (const key of ["summary", "deadline", "location", "institution", "discipline", "ssd", "sourceUrl", "positionType"]) {
    assert.equal(positionTitleContext(a, [a, { ...b, [key]: "different" }]).heading, a.title, key);
  }
  assert.equal(positionTitleContext({ ...a, sourceUrl: b.sourceUrl }, [a, b]).heading, a.title);
});

const common = {
  title: "Procedura selettiva per un incarico post-doc",
  institution: "Università di Milano",
  positionType: "Postdoc"
};

test("distinguishes same-title calls at the same university using their source SSD", () => {
  const oncology = { ...common, id: "mur-postdoc-1", ssd: "MEDS-09/A - Oncologia medica" };
  const physics = { ...common, id: "mur-postdoc-2", ssd: "PHYS-03/A - Fisica sperimentale" };
  const open = [oncology, physics];

  assert.deepEqual(positionTitleContext(oncology, open), {
    heading: `${common.title} — MEDS-09/A - Oncologia medica`,
    metadataSubject: "Postdoc — MEDS-09/A - Oncologia medica"
  });
  assert.notEqual(positionTitleContext(oncology, open).heading, positionTitleContext(physics, open).heading);
});

test("keeps unique and archived official titles intact", () => {
  const open = { ...common, id: "mur-postdoc-1", ssd: "MEDS-09/A" };
  const archived = { ...common, id: "mur-postdoc-2", ssd: "PHYS-03/A" };
  const expected = { heading: common.title, metadataSubject: common.title };
  assert.deepEqual(positionTitleContext(open, [open]), expected);
  assert.deepEqual(positionTitleContext(archived, [open]), expected);
});

test("uses the SSD when universities differ but the official call title is the same", () => {
  const milan = { ...common, id: "mur-postdoc-1", ssd: "MEDS-09/A" };
  const pavia = { ...common, id: "mur-postdoc-2", institution: "Università di Pavia", ssd: "MATH-04/A" };
  assert.equal(positionTitleContext(milan, [milan, pavia]).metadataSubject, "Postdoc — MEDS-09/A");
});

test("normalizes multiline source sectors for readable discovery titles", () => {
  const mixed = { ...common, id: "mur-postdoc-1", ssd: "MEDS-13/A - Chirurgia toracica\nMEDS-13/B - Chirurgia vascolare" };
  const peer = { ...common, id: "mur-postdoc-2", ssd: "ECON-01/A" };
  assert.equal(
    positionTitleContext(mixed, [mixed, peer]).heading,
    `${common.title} — MEDS-13/A - Chirurgia toracica MEDS-13/B - Chirurgia vascolare`
  );
});
