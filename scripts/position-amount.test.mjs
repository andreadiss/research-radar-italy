import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

const source = readFileSync(new URL("../lib/position-amount.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { positionAmountLabel } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
const positions = JSON.parse(readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
const find = (id) => positions.find((row) => row.id === id);

test("11 December intake: verify annual amounts, omit conflicting periods and placeholders", () => {
  const record = find("mur-postdoc-assignments-321909");
  assert.equal(positionAmountLabel(record), "38.531 € annui");
  assert.equal(positionAmountLabel({ ...record, salaryOrAmount: "38.532 Euro" }), null);
  for (const id of ["mur-postdoc-assignments-321883", "mur-postdoc-assignments-321916",
    "mur-research-assignments-321922", "mur-research-assignments-321804"]) {
    assert.equal(positionAmountLabel(find(id)), null, id);
  }
});

test("10 December intake: preserve cents, withhold ambiguous amounts and placeholders", () => {
  const record = find("mur-research-contracts-321864");
  assert.equal(positionAmountLabel(record), "34.147,78 € annui");
  assert.equal(positionAmountLabel({ ...record, salaryOrAmount: "34.147 Euro" }), null);
  assert.equal(positionAmountLabel(find("mur-doctorates-321863")), "16.243 € annui");
  for (const id of ["mur-research-contracts-321811", "mur-research-contracts-321810",
    "mur-postdoc-assignments-321666", "mur-research-assignments-321803",
    "mur-research-assignments-321663", "mur-postdoc-assignments-321345"]) {
    assert.equal(positionAmountLabel(find(id)), null, id);
  }
});

test("the 9 December intake annotates verified amounts and suppresses incomplete or ambiguous evidence", () => {
  const record = find("mur-research-assignments-321561");
  assert.equal(positionAmountLabel(record), "22.500 € annui");
  assert.equal(positionAmountLabel({ ...record, salaryOrAmount: "22.501 Euro" }), null);
  assert.equal(positionAmountLabel(find("mur-postdoc-assignments-321565")), null);
  assert.equal(positionAmountLabel(find("mur-postdoc-assignments-321601")), null);
  assert.equal(positionAmountLabel(find("mur-research-contracts-321580")), null);
});

test("the 8 December intake displays the confirmed annual value, not a monthly figure", () => {
  const record = find("mur-research-assignments-321540");
  assert.equal(positionAmountLabel(record), "27.754 € annui");
  assert.equal(positionAmountLabel({ ...record, salaryOrAmount: "27.755 Euro" }), null);
});

test("verified annual amount preserves the official figure and only adds its unit", () => {
  const record = find("mur-postdoc-assignments-321525");
  assert.equal(positionAmountLabel(record), "48.548 € annui");
  assert.equal(positionAmountLabel({ ...record, salaryOrAmount: "48.549 Euro" }), null);
  assert.equal(positionAmountLabel({ ...record, sourceUrl: "https://example.org" }), null);
});

test("a new record without complete evidence omits the amount, even if the cache later provides one", () => {
  const record = find("mur-research-contracts-321531");
  assert.equal(positionAmountLabel(record), null);
  assert.equal(positionAmountLabel({ ...record, salaryOrAmount: "10.000 Euro" }), null);
});

test("records outside the reviewed batch keep their existing presentation", () => {
  const historical = find("mur-research-assignments-321500");
  assert.equal(positionAmountLabel(historical), historical.salaryOrAmount);
});

test("omits a new amount when the two official records disagree", () => {
  assert.equal(positionAmountLabel(find("mur-postdoc-assignments-321529")), null);
});

test("does not display the INFN Lecce employer cost as the award", () => {
  // Keep the active and archived cases independent of the latest catalog sync.
  const source = find("mur-research-assignments-321025");
  assert.ok(source);
  const record = { ...source, archivedAt: null };
  assert.equal(positionAmountLabel(record), null);
  assert.equal(positionAmountLabel({ ...record, archivedAt: "2026-12-12" }), record.salaryOrAmount);
  assert.equal(positionAmountLabel({ ...record, sourceUrl: "https://example.org/" }), record.salaryOrAmount);
});
