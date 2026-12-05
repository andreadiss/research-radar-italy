import test from "node:test";
import assert from "node:assert/strict";
import {normalizeRecords} from "./mur-normalize.mjs";
const record = (id, ssd) => ({externalId:id, sourceCategory:"test", title:"Procedura selettiva per ricercatore a tempo determinato", institution:"Università di Roma", deadline:"2026-12-31", sourceUrl:`https://bandi.mur.gov.it/test/${id}`, ssd});
test("different SSDs do not hide a later same-sector duplicate candidate", () => {
  const result = normalizeRecords([record("a","MEDF-01/A"),record("b","GIUR-06/A"),record("c","MEDF-01/A")]);
  assert.equal(result.length,3);
  assert.equal(result[1].possibleDuplicateOf,undefined);
  assert.equal(result[2].possibleDuplicateOf,"mur-test-a");
});
test("unknown sectors still require duplicate review", () => {
  const result=normalizeRecords([record("a","MEDF-01/A"),record("b","-")]);
  assert.equal(result[1].possibleDuplicateOf,"mur-test-a");
});
test("exact source URL still deduplicates despite conflicting SSD fields", () => {
  const a=record("a","MEDF-01/A"), b={...record("b","GIUR-06/A"),sourceUrl:a.sourceUrl};
  assert.equal(normalizeRecords([a,b]).length,1);
});

test("MUR amounts distinguish grouping from decimal marks and preserve nonnumeric text", () => {
  for (const [amount, expected] of [
    ["48.000", "48.000 Euro"],
    ["48.000,00", "48.000 Euro"],
    ["29.162,34", "29.162,34 Euro"],
    ["48000", "48.000 Euro"],
    ["48000,50", "48.000,5 Euro"],
    ["48000.50", "48.000,5 Euro"],
    ["48,000", "48.000 Euro"],
    ["48,000.50", "48.000,5 Euro"],
    ["48\u202f000,50", "48.000,5 Euro"],
    ["€ 48.000", "48.000 Euro"],
    [0, "0 Euro"],
    ["", "Da bando ufficiale"],
    ["Da definire", "Da definire Euro"],
    ["da 25.000 a 30.000 euro", "da 25.000 a 30.000 euro"],
  ]) {
    const [position] = normalizeRecords([{ ...record("a", "MEDF-01/A"), amount, rawFields: { Valuta: "Euro" } }]);
    assert.equal(position.salaryOrAmount, expected, String(amount));
  }
});
