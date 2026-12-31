import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
import ts from "typescript";
import { applyVerifiedPositionEnrichment, verifiedDeadlineTime } from "../lib/verified-position-enrichments.mjs";

const source = readFileSync(new URL("../lib/position-amount.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } });
const requireLib = createRequire(new URL("../lib/position-amount.ts", import.meta.url));
const exports = {};
new Function("require", "exports", outputText)(requireLib, exports);
const { positionAmountLabel } = exports;
const positions = JSON.parse(readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));
const find = (id) => positions.find((row) => row.id === id);

test("27 Dec: Sapienza intake verifies recipient pay only when sources agree, and rejects stale evidence", () => {
  const additions = requireLib("./generated/editorial-additions.json");
  for (const [id, pay, duration, pdf] of [
    ["mur-postdoc-assignments-322578","29.162,20 € lordi annui, in rate mensili","12 mesi","https://trasparenza.uniroma1.it/download/2904837.html"],
    ["mur-research-assignments-322587","22.500,00 € lordi annui, in rate mensili","24 mesi","https://trasparenza.uniroma1.it/download/2905009.html"],
    ["mur-postdoc-assignments-322589",null,"12 mesi","https://trasparenza.uniroma1.it/download/2905037.html"],
  ]) {
    const raw = find(id);
    assert.equal(additions[id], "2026-12-27");
    if (!raw || raw.archivedAt || raw.updatedAt !== "2026-12-27T08:03:44.000Z") continue;
    assert.equal(raw.publishedAt, "2026-12-23");
    assert.equal(positionAmountLabel(raw), null);
    const verified = applyVerifiedPositionEnrichment(raw);
    assert.equal(verified.verificationUrl, pdf);
    assert.equal(verified.duration, duration);
    assert.equal(verifiedDeadlineTime(verified), "23:59");
    assert.equal(positionAmountLabel(verified), pay);
    assert.deepEqual(applyVerifiedPositionEnrichment(verified), verified);
    for (const key of ["sourceUrl", "title", "deadline", "duration", "salaryOrAmount", "summary", "archivedAt", "verificationUrl"]) {
      const changed = applyVerifiedPositionEnrichment({ ...raw, [key]: "other" });
      assert.equal(positionAmountLabel(changed), null, key);
      assert.equal(verifiedDeadlineTime(changed), null, key);
      assert.equal(positionAmountLabel({ ...verified, [key]: "other" }), null, key);
    }
  }
});

test("26 Dec: Tor Vergata pay, deadline and duration require the exact call", () => {
  const additions = requireLib("./generated/editorial-additions.json");
  for (const [id, code, pay, duration] of [
    ["mur-research-contracts-322567", "cr20260123", "28.283,95 € lordi annui", "24 mesi"],
    ["mur-research-contracts-322568", "cr20260330", "38.986,46 € lordi annui", "24 mesi"],
    ["mur-research-contracts-322569", "cr20260331", "38.986,46 € lordi annui", "24 mesi"],
    ["mur-research-assignments-322573", "ir202654", "22.500,00 € lordi annui, in rate mensili", "24 mesi"],
    ["mur-research-assignments-322574", "ir202655", "22.500,00 € lordi annui, in rate mensili", "12 mesi"]
  ]) {
    const raw = find(id);
    assert.equal(additions[id], "2026-12-26");
    // Future imports may archive or replace these calls; never require stale evidence.
    if (!raw || raw.archivedAt || raw.updatedAt !== "2026-12-26T08:06:40.000Z") continue;
    assert.equal(raw.publishedAt, "2026-12-23");
    assert.equal(positionAmountLabel(raw), null);
    const verified = applyVerifiedPositionEnrichment(raw);
    assert.equal(positionAmountLabel(verified), pay);
    assert.equal(verified.duration, duration);
    assert.equal(verifiedDeadlineTime(verified), "23:59");
    assert.ok(verified.verificationUrl.startsWith("https://pica.cineca.it/uniroma2/" + code + "/file/"));
    assert.deepEqual(applyVerifiedPositionEnrichment(verified), verified);
    for (const key of ["sourceUrl", "verificationUrl", "title", "deadline", "duration", "salaryOrAmount", "summary", "archivedAt"]) {
      const changed = applyVerifiedPositionEnrichment({ ...raw, [key]: "other" });
      assert.equal(positionAmountLabel(changed), null, key);
      assert.equal(verifiedDeadlineTime(changed), null, key);
      assert.equal(positionAmountLabel({ ...verified, [key]: "other" }), null, key);
    }
  }
});

test("26 Dec evening: UNIMORE exact call, recipient pay, date and source", () => {
  const additions = requireLib("./generated/editorial-additions.json");
  for (const [id, pay, date, pdf] of [
    ["mur-research-contracts-322453","34.679,62 € lordi annui","2026-12-22","https://www.unimo.it/sites/default/files/2026-12/bando%20CdR%20Prof.%20BERTOLINI%20CDR-2026-017.pdf"],
    ["mur-research-contracts-322546","40.197,04 € lordi annui","2026-12-23","https://www.unimo.it/sites/default/files/2026-12/bando%20CdR%20Prof.%20GUARDIANO%20CDR-2026_018.pdf"],
    ["mur-research-contracts-322547","34.679,62 € lordi annui","2026-12-23","https://www.unimo.it/sites/default/files/2026-12/bando%20CdR%20Prof.%20TIRABOSCHI%20CDR-2026-019.pdf"],
    ["mur-research-contracts-322548","29.162,20 € lordi annui","2026-12-23","https://www.unimore.it/sites/default/files/2026-12/bando%20CdR%20Prof.%20BARATER%20CDR-2026-020.pdf"]
  ]) {
    assert.equal(additions[id], "2026-12-26");
    const raw = find(id);
    if (!raw || raw.archivedAt || raw.updatedAt !== "2026-12-26T16:09:43.000Z") continue;
    assert.equal(raw.publishedAt, date);
    assert.equal(positionAmountLabel(raw), null);
    const verified = applyVerifiedPositionEnrichment(raw);
    assert.equal(positionAmountLabel(verified), pay);
    assert.equal(verified.duration, "24 mesi");
    assert.equal(verifiedDeadlineTime(verified), "13:00");
    assert.equal(verified.verificationUrl, pdf);
    assert.deepEqual(applyVerifiedPositionEnrichment(verified), verified);
    for (const key of ["sourceUrl", "title", "department", "location", "deadline", "duration", "salaryOrAmount", "summary", "ssd", "verificationUrl", "archivedAt"]) {
      const changed = applyVerifiedPositionEnrichment({...raw, [key]: "other"});
      assert.equal(positionAmountLabel(changed), null, key);
      assert.equal(verifiedDeadlineTime(changed), null, key);
      assert.equal(positionAmountLabel({...verified, [key]: "other"}), null, key);
    }
  }
});

test("21 December: pay comes from the matched university call, never the MUR budget", () => {
  for (const [number, label, site, url] of [
    [322324, "28.456,48 € lordi annui, in rate mensili", "Roma", "https://web.uniroma1.it/trasparenza/dettaglio_bando_albo/248575"],
    [322323, "30.002,00 € lordi annui", "San Benedetto del Tronto (AP)", "https://www.unicam.it/bandi/2026/bando-dr-protn-101376-del-18122026"]
  ]) {
    const cached = { ...find("mur-research-contracts-" + number), archivedAt: null };
    // Reconstruct the input before enrichment even after a sync persisted it.
    const raw = {
      ...cached, verificationUrl: undefined, duration: "Da bando ufficiale",
      department: "Da bando ufficiale", location: number === 322323 ? "Camerino" : "Roma"
    };
    const verified = applyVerifiedPositionEnrichment(raw);
    assert.equal(positionAmountLabel(raw), null);
    assert.equal(positionAmountLabel(verified), label);
    assert.equal(positionAmountLabel(applyVerifiedPositionEnrichment(cached)), label);
    assert.deepEqual(applyVerifiedPositionEnrichment(verified), verified);
    assert.equal(verified.duration, "24 mesi");
    assert.equal(verified.location, site);
    assert.equal(verified.verificationUrl, url);
    assert.equal(verified.title, raw.title);
    assert.equal(verified.salaryOrAmount, raw.salaryOrAmount);
    for (const key of ["id", "sourceUrl", "title", "institution", "location", "deadline", "duration", "salaryOrAmount", "archivedAt", "verificationUrl"]) {
      const changed = { ...raw, [key]: "other" };
      const result = applyVerifiedPositionEnrichment(changed);
      assert.deepEqual(result, changed, key);
      assert.equal(positionAmountLabel(result), null, key);
      assert.equal(positionAmountLabel({ ...verified, [key]: "other" }), null, "cached " + key);
    }
    assert.equal(positionAmountLabel({ ...verified, verificationUrl: undefined }), null);
    assert.equal(positionAmountLabel({ ...verified, archivedAt: "2027-02-01" }), null);
    for (const key of ["department", "region", "positionType", "ssd", "publishedAt"]) {
      assert.equal(positionAmountLabel({ ...verified, [key]: "other" }), null, key);
    }
  }
  assert.equal(positionAmountLabel(applyVerifiedPositionEnrichment(find("mur-research-contracts-322305"))), null);
});

test("UniCal 322306 includes employer contributions, not a gross salary", () => {
  assert.equal(positionAmountLabel(find("mur-research-assignments-322306")), null);
});

test("18 December: exact annual MUR figures only, no employer costs or rounded values", () => {
  for (const [id, label] of Object.entries({
    "mur-research-assignments-322145": "28.104 € annui",
    "mur-research-assignments-322147": "28.104 € annui",
    "mur-research-assignments-322224": "22.699 € annui",
    "mur-postdoc-assignments-322205": "40.197 € annui",
    "mur-research-contracts-322211": "29.162 € annui",
    "mur-research-contracts-322225": "48.000 € annui",
    "mur-research-assignments-321814": "22.754 € annui",
  })) {
    const row = find(id);
    assert.equal(positionAmountLabel(row), label);
    assert.equal(positionAmountLabel({ ...row, sourceUrl: "changed" }), null);
    assert.equal(positionAmountLabel({ ...row, salaryOrAmount: "changed" }), null);
  }
  for (const id of [322226, 322227, 322229, 322236, 322203]) {
    assert.equal(positionAmountLabel(positions.find(p => p.id.endsWith("-" + id))), null);
  }
});

test("17 December: exclude employer costs, conflicting figures and rounding", () => {
  for (const id of [322148, 322150, 322153, 322158]) {
    assert.equal(positionAmountLabel(find(`mur-postdoc-assignments-${id}`)), null);
  }
  const record = find("mur-research-assignments-322152");
  assert.equal(positionAmountLabel(record), "22.500 € annui");
  assert.equal(positionAmountLabel({ ...record, salaryOrAmount: "23.000 Euro" }), null);
});

test("16 December: a budget is not an annual award", () => {
  assert.equal(positionAmountLabel(find("mur-postdoc-assignments-322047")), "29.162 € annui");
  assert.equal(positionAmountLabel(find("mur-postdoc-assignments-322084")), null);
  assert.equal(positionAmountLabel(find("mur-research-contracts-322088")), null);
});

test("the legacy fallback remains limited to the exact 2af1231 IDs", () => {
  const ids = Object.entries(requireLib("./legacy-amount-ids.json"))
    .flatMap(([prefix, numbers]) => numbers.map(n => `${prefix}-${n}`)).sort();
  assert.equal(new Set(ids).size, 4065);
  assert.equal(createHash("sha256").update(ids.join("\n")).digest("hex"),
    "a73f898d6191034b2295f5008c2eb699c9d51451135ac37aa784e3f7dd11629a");
});

test("unseen IDs never inherit an amount, including old imports and archived records", () => {
  const record = find("mur-research-assignments-322003");
  for (const id of ["mur-postdoc-assignments-1", "mur-doctorates-999999", "unknown"]) {
    assert.equal(positionAmountLabel({ ...record, id }), null);
    assert.equal(positionAmountLabel({ ...record, id, archivedAt: "2026-12-15" }), null);
  }
});

test("14 December: require matching source and figure; omit incomplete evidence", () => {
  const record = find("mur-research-assignments-322003");
  assert.equal(positionAmountLabel(record), "22.500 € annui");
  assert.equal(positionAmountLabel({ ...record, sourceUrl: record.sourceUrl + "/other" }), null);
  assert.equal(positionAmountLabel({ ...record, salaryOrAmount: "33.682 Euro" }), null);
  for (const id of ["mur-research-assignments-322000", "mur-research-contracts-322001",
    "mur-research-assignments-322005", "mur-research-contracts-321943",
    "mur-postdoc-assignments-321955", "mur-postdoc-assignments-321957", "mur-postdoc-assignments-322004",
    "mur-research-assignments-321965", "mur-research-assignments-321966", "mur-research-assignments-321968"]) {
    assert.equal(positionAmountLabel(find(id)), null, id);
  }
});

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

test("24 December: only the verified recipient gross annual amount is shown for three exact calls", () => {
  for (const [id,label] of [
    ["mur-research-contracts-322077","35.162,00 € lordi annui"],
    ["mur-research-assignments-322385","25.000,00 € lordi annui"],
    ["mur-research-assignments-322383","23.265,00 € lordi annui"]
  ]) {
    const raw=find(id), verified=applyVerifiedPositionEnrichment(raw);
    assert.equal(positionAmountLabel(raw),null,id);
    assert.equal(positionAmountLabel(verified),label,id);
    assert.equal(positionAmountLabel(JSON.parse(JSON.stringify(verified))),label,id);
    for(const k of ["sourceUrl","summary","deadline","salaryOrAmount","verificationUrl","archivedAt"]){
      assert.equal(positionAmountLabel({...verified,[k]:"changed"}),null,id+" "+k);
    }
  }
  assert.equal(positionAmountLabel(applyVerifiedPositionEnrichment(find("mur-doctorates-321281"))),null);
});

test("27 December: individual annual Cagliari scholarship and Parma salary only with matching evidence", () => {
  for (const [id,label] of [
    ["mur-doctorates-321300","16.243,00 € annui per posto con borsa, al lordo degli oneri previdenziali a carico del percipiente (rate mensili posticipate)"],
    ["mur-research-contracts-322445","29.162,20 € lordi annui in rate mensili"]
  ]) {
    const raw=find(id), verified=applyVerifiedPositionEnrichment(raw);
    assert.equal(positionAmountLabel(raw),null,id);
    assert.equal(positionAmountLabel(verified),label,id);
    assert.equal(positionAmountLabel(JSON.parse(JSON.stringify(verified))),label,id);
    for (const key of ["sourceUrl","title","summary","deadline","salaryOrAmount","verificationUrl","archivedAt"]) {
      assert.equal(positionAmountLabel({...verified,[key]:"changed"}),null,id+" "+key);
    }
  }
  assert.equal(positionAmountLabel(applyVerifiedPositionEnrichment(find("mur-doctorates-321281"))),null);
});

test("25 December: UniBo 322054 annual gross salary requires the exact university notice", () => {
  const raw=find("mur-postdoc-assignments-322054");
  const verified=applyVerifiedPositionEnrichment(raw);
  assert.equal(positionAmountLabel(raw),null);
  assert.equal(positionAmountLabel(verified),"29.162,00 € lordi annui");
  assert.equal(positionAmountLabel(JSON.parse(JSON.stringify(verified))),"29.162,00 € lordi annui");
  assert.equal(positionAmountLabel({...verified,deadline:"2027-01-01"}),null);
});

test("29 December: UniBo I-STAR annual gross recipient pay must match the exact university notice", () => {
  const raw = find("mur-research-contracts-322160");
  const verified = applyVerifiedPositionEnrichment(raw);
  assert.equal(positionAmountLabel(raw), null);
  assert.equal(positionAmountLabel(verified), "29.162,00 € lordi annui (tredicesima compresa)");
  assert.equal(positionAmountLabel(JSON.parse(JSON.stringify(verified))), "29.162,00 € lordi annui (tredicesima compresa)");
  for (const key of ["title","summary","sourceUrl","institution","department","deadline","salaryOrAmount","duration","verificationUrl","archivedAt"]) {
    assert.equal(positionAmountLabel({...verified,[key]:"changed"}), null, key);
  }
  assert.equal(positionAmountLabel(applyVerifiedPositionEnrichment(find("mur-postdoc-assignments-322047"))), "29.162 € annui");
});
