import test from "node:test";
import assert from "node:assert/strict";
import { positionDiscoveryDate, isNewPosition } from "../lib/position-freshness.mjs";

test("an editorial addition counts on the date it enters the site, not its older official date", () => {
  const pos = {id:"new", publishedAt:"2026-12-23"};
  const editorial = {new:"2026-12-25"};
  assert.equal(positionDiscoveryDate(pos, editorial), "2026-12-25");
  assert.equal(pos.publishedAt, "2026-12-23");
  assert.equal(isNewPosition(pos, "2026-12-25", editorial), true);
  assert.equal(isNewPosition(pos, "2026-12-26", editorial), false);
});
test("an ordinary official publication remains new and a correction is not a new call", () => {
  assert.equal(isNewPosition({id:"ordinary", publishedAt:"2026-12-25"}, "2026-12-25", {}), true);
  assert.equal(isNewPosition({id:"corrected", publishedAt:"2026-12-21",updatedAt:"2026-12-25"}, "2026-12-25", {}), false);
});
test("an earlier insertion date cannot supersede a later official publication", () => {
  assert.equal(positionDiscoveryDate({id:"ordinary", publishedAt:"2026-12-25"}, {ordinary:"2026-12-24"}), "2026-12-25");
});
