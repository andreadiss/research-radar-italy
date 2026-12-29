import test from "node:test";
import assert from "node:assert/strict";
import { positionDiscoveryDate, isNewPosition, positionFreshnessLabel, positionFreshnessSummary } from "../lib/position-freshness.mjs";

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

test("badge persists for three calendar dates while daily count remains separate", () => {
  const pos = {id:"new", publishedAt:"2026-12-23"};
  const editorial = {new:"2026-12-26"};
  assert.equal(positionFreshnessLabel(pos, "2026-12-26", editorial), "Aggiunta oggi");
  assert.equal(positionFreshnessLabel(pos, "2026-12-27", editorial), "Nuovo");
  assert.equal(positionFreshnessLabel(pos, "2026-12-28", editorial), "Nuovo");
  assert.equal(positionFreshnessLabel(pos, "2026-12-29", editorial), null);
  assert.equal(positionFreshnessLabel(pos, "2026-12-25", editorial), null);
  assert.equal(isNewPosition(pos, "2026-12-28", editorial), false);
  assert.equal(isNewPosition(pos, "2026-12-26", editorial), true);
});

test("official publications, year boundaries and DST use calendar days", () => {
  const pos = {id:"official", publishedAt:"2026-12-31"};
  assert.equal(positionFreshnessLabel(pos, "2026-12-31", {}), "Nuova oggi");
  assert.equal(positionFreshnessLabel(pos, "2027-01-02", {}), "Nuovo");
  assert.equal(positionFreshnessLabel(pos, "2027-01-03", {}), null);
  assert.equal(positionFreshnessLabel(pos, "2026-12-30", {}), null);
  assert.equal(positionFreshnessLabel({...pos, publishedAt:"2026-10-24"}, "2026-10-26", {}), "Nuovo");
});

test("invalid dates and changes to existing calls never earn a badge", () => {
  assert.equal(positionFreshnessLabel({id:"old",publishedAt:"2026-12-20",updatedAt:"2026-12-28"}, "2026-12-28", {}), null);
  assert.equal(positionFreshnessLabel({id:"invalid",publishedAt:"2026-02-31"}, "2026-03-03", {}), null);
  assert.equal(positionFreshnessLabel({id:"invalid",publishedAt:""}, "2026-12-28", {}), null);
  assert.equal(positionFreshnessLabel({id:"ordinary",publishedAt:"2026-12-28"}, "2026-12-28", {ordinary:"2026-12-27"}), "Nuova oggi");
});

test("home summary counts open additions across three calendar days without changing daily count", () => {
  const items = [
    {id:"dec26", publishedAt:"2026-12-23"},
    {id:"dec27a", publishedAt:"2026-12-23"},
    {id:"dec27b", publishedAt:"2026-12-21"},
    {id:"today", publishedAt:"2026-12-29"},
    {id:"correction", publishedAt:"2026-12-20",updatedAt:"2026-12-29"},
    {id:"future", publishedAt:"2026-12-30"}
  ];
  const editorial = {dec26:"2026-12-26",dec27a:"2026-12-27",dec27b:"2026-12-27"};
  assert.deepEqual(positionFreshnessSummary(items, "2026-12-29", editorial),
    {todayCount:1,recentCount:3,homeLabel:"3 nuove negli ultimi 3 giorni · 1 oggi"});
  assert.deepEqual(positionFreshnessSummary(items.slice(0,3), "2026-12-29", editorial),
    {todayCount:0,recentCount:2,homeLabel:"2 nuove negli ultimi 3 giorni"});
  assert.deepEqual(positionFreshnessSummary([items[3]], "2026-12-29", editorial),
    {todayCount:1,recentCount:1,homeLabel:"1 nuova oggi"});
  assert.deepEqual(positionFreshnessSummary([items[1]], "2026-12-29", editorial),
    {todayCount:0,recentCount:1,homeLabel:"1 nuova negli ultimi 3 giorni"});
  assert.deepEqual(positionFreshnessSummary(items.slice(0,3), "2026-12-30", editorial),
    {todayCount:0,recentCount:0,homeLabel:null});
  assert.deepEqual(positionFreshnessSummary([], "2026-12-29", editorial),
    {todayCount:0,recentCount:0,homeLabel:null});
});
