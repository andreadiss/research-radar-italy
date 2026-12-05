import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { positionCardPresentation, reviewedCardCopy, reviewedPositionCardSummary } from "../lib/position-card-copy.mjs";
import { applyVerifiedPositionEnrichment } from "../lib/verified-position-enrichments.mjs";
import { positionTopicPresentation } from "../lib/position-topic.mjs";
import { positionTitleContext } from "../lib/position-title-context.mjs";

test("November 12 priority copy matches sources and keeps invalidated reviews disabled", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-12.json", import.meta.url)));
  assert.equal(batch.cards.length, 7);
  assert.equal(batch.deferredReviews.length, 3);
  for (const card of batch.cards) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, `${card.id}:${key}`);
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
  for (const card of batch.deferredReviews) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.previousProposal });
    for (const [key, value] of Object.entries(card.currentSource)) assert.equal(source[key], value);
    assert.equal(positionCardPresentation(source).title, source.title);
  }
});

const positions = JSON.parse(readFileSync(new URL("../lib/generated/mur-positions.json", import.meta.url)));

test("November 21 copy matches source, fingerprint and exposed surfaces", () => {
  const review = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-21.json", import.meta.url)));
  const queue = JSON.parse(readFileSync(new URL("../docs/growth/copy-queue-2026-11-21.json", import.meta.url)));
  assert.equal(review.cards.length, 6);
  for (const card of review.cards) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id);
    const item = queue.items.find(entry => entry.id === card.id);
    assert.equal(item.fingerprint, card.fingerprint);
    assert.deepEqual(item.surfaces, card.surfaces);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
});

test("November 20 copy matches source, fingerprint and exposed surfaces", () => {
  const review = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-20.json", import.meta.url)));
  const queue = JSON.parse(readFileSync(new URL("../docs/growth/copy-queue-2026-11-20.json", import.meta.url)));
  assert.equal(review.cards.length, 6);
  for (const card of review.cards) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id);
    const item = queue.items.find(entry => entry.id === card.id);
    assert.equal(item.fingerprint, card.fingerprint);
    assert.deepEqual(item.surfaces, card.surfaces);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
});

test("November 19 copy matches source, fingerprint and exposed surfaces", () => {
  const review = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-19.json", import.meta.url)));
  const queue = JSON.parse(readFileSync(new URL("../docs/growth/copy-queue-2026-11-19.json", import.meta.url)));
  assert.equal(review.cards.length, 8);
  for (const card of review.cards) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id);
    const item = queue.items.find(entry => entry.id === card.id);
    assert.equal(item.fingerprint, card.fingerprint);
    assert.deepEqual(item.surfaces, card.surfaces);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
  assert.match(review.cards.find(card => card.id.endsWith("-154111")).proposal.title, /posto riservato/);
});

test("November 18 editorial revisions match the source, registry and exposed snapshot", () => {
  const review = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-18.json", import.meta.url)));
  const queue = JSON.parse(readFileSync(new URL("../docs/growth/copy-queue-2026-11-18.json", import.meta.url)));
  assert.equal(review.cards.length, 8);
  for (const card of review.cards) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id);
    const item = queue.items.find(entry => entry.id === card.id);
    assert.equal(item.fingerprint, card.fingerprint);
    assert.deepEqual(item.surfaces, card.surfaces);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
});

test("November 17 exposed-card batch matches source and states the Genoa limit", () => {
  const registry = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-17.json", import.meta.url)));
  const queue = JSON.parse(readFileSync(new URL("../docs/growth/copy-queue-2026-11-17.json", import.meta.url)));
  assert.equal(registry.cards.length, 7);
  for (const card of registry.cards) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    assert.ok(source, card.id);
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, `${card.id}:${key}`);
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
    assert.equal(queue.items.find(item => item.id === card.id).fingerprint, card.fingerprint);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
  assert.match(registry.cards[0].proposal.summary, /non specifica i singoli temi/);
});

test("November 15 priority copy matches source and keeps the reserved position explicit", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-15.json", import.meta.url))).cards;
  const queue = JSON.parse(readFileSync(new URL("../docs/growth/copy-queue-2026-11-15.json", import.meta.url)));
  assert.equal(batch.length, 3);
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    assert.ok(source, card.id);
    assert.equal(source.title, card.original.title);
    assert.equal(source.summary, card.original.summary);
    assert.equal(source.sourceUrl, card.sourceUrl);
    assert.equal(queue.items.find(item => item.id === card.id).fingerprint, card.fingerprint);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
  assert.match(batch[0].proposal.summary, /riservata ai dipendenti/);
});

test("November 14 priority copy matches sources and preserves multiple-contract scope", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-14.json", import.meta.url))).cards;
  assert.equal(batch.length, 10);
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
    // Source changed at the November 18 sync; keep the historical review, never reapply it to a different call.
    if (card.id === "mur-postdoc-assignments-320180" && Object.entries(card.source).some(([key, value]) => source[key] !== value)) {
      assert.equal(positionCardPresentation(source).title, source.title);
      assert.equal(positionCardPresentation(source).summary, source.summary);
      continue;
    }
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, `${card.id}:${key}`);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
  const calipso = positionCardPresentation(positions.find(position => position.id === "mur-research-contracts-320262"));
  assert.match(calipso.title, /tre contratti/);
  assert.match(calipso.summary, /solo il primo ambito/);
  assert.notEqual(positionCardPresentation(positions.find(position => position.id === "mur-research-contracts-320273")).title, positionCardPresentation(positions.find(position => position.id === "mur-research-contracts-320274")).title);
});

test("November 13 home and landing copy matches sources and exposes source limitations", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-13.json", import.meta.url))).cards;
  assert.equal(batch.length, 10);
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, `${card.id}:${key}`);
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
  assert.match(positionCardPresentation(positions.find(position => position.id === "mur-research-assignments-320171")).summary, /Attività specifiche non descritte nella scheda fonte/);
});

test("the original ten-card pilot is preserved and all reviewed IDs remain unique", () => {
  const pilot = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-10-30.json", import.meta.url))).cards;
  assert.equal(pilot.length, 10);
  for (const card of pilot) {
    const review = reviewedCardCopy.find(({ source }) => source.id === card.id);
    assert.deepEqual(review, { source: card.source, ...card.proposal });
  }
  assert.equal(new Set(reviewedCardCopy.map(({ source }) => source.id)).size, reviewedCardCopy.length);
});

for (const review of reviewedCardCopy) {
  test(`card copy and official detail remain separate: ${review.source.id}`, () => {
    const raw = positions.find(({ id }) => id === review.source.id);
    // A later sync may change the source; that should safely disable the review,
    // not fail the entire daily import or publish stale copy.
    if (!raw) return;
    const position = applyVerifiedPositionEnrichment(raw);
    const before = JSON.stringify(position);
    const matches = Object.entries(review.source).every(([key, value]) => position[key] === value);
    const shown = positionCardPresentation(position);
    if (matches) {
      assert.equal(shown.title, review.title);
      assert.equal(shown.topic.text, review.summary);
      assert.ok(shown.topic.text.length <= 230);
      assert.equal(positionTitleContext(position, [position]).heading, raw.title);
    } else {
      assert.equal(shown.title, position.title);
      assert.deepEqual(shown.topic, positionTopicPresentation(position.title, position.summary));
    }
    assert.equal(JSON.stringify(position), before);
  });
}

test("the published October 31 batch is preserved exactly", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-10-31.json", import.meta.url))).cards;
  assert.equal(batch.length, 2);
  for (const card of batch) {
    const source = Object.fromEntries(["id", "sourceUrl", "positionType", "institution", "ssd", "location"].map(key => [key, card[key]]));
    Object.assign(source, card.original);
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source, ...card.proposal });
  }
});

test("the published November 1 batch is preserved exactly", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-01.json", import.meta.url))).cards;
  assert.equal(batch.length, 2);
  for (const card of batch) {
    const source = Object.fromEntries(["id", "sourceUrl", "positionType", "institution", "ssd", "location"].map(key => [key, card[key]]));
    Object.assign(source, card.original);
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source, ...card.proposal });
  }
});

test("the published November 2 batch is preserved exactly", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-02.json", import.meta.url))).cards;
  assert.equal(batch.length, 2);
  for (const card of batch) {
    const source = Object.fromEntries(["id", "sourceUrl", "positionType", "institution", "ssd", "location"].map(key => [key, card[key]]));
    Object.assign(source, card.original);
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source, ...card.proposal });
  }
});

test("the urgent homepage batch covers all six reviewed sources", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-03-home.json", import.meta.url))).cards;
  assert.equal(batch.length, 6);
  for (const card of batch) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.source.id), card);
    assert.ok(card.title.length < 90);
    assert.doesNotMatch(card.title, /procedura|selezione pubblica/i);
  }
});

test("a resolved duplicate warning invalidates the duplicate-specific summary", () => {
  const review = reviewedCardCopy.find(review => review.source.id === "mur-research-contracts-319575");
  const changed = { ...review.source, possibleDuplicateOf: undefined };
  assert.equal(positionCardPresentation(changed).summary, changed.summary);
});

test("November 6 recovery batch matches source and preserves restricted eligibility", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-06.json", import.meta.url))).cards;
  assert.equal(batch.length, 10);
  for (const card of batch) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  const restricted = batch.find(card => card.id === "mur-doctorates-319080");
  assert.match(restricted.proposal.title, /posti riservati/);
  assert.match(restricted.proposal.summary, /Due posizioni riservate ai dipendenti/);
});

test("changed source content or context disables editorial copy", () => {
  const original = reviewedCardCopy[0].source;
  for (const key of Object.keys(original)) {
    const changed = { ...original, [key]: `${original[key]} updated` };
    const shown = positionCardPresentation(changed, "Contextual fallback");
    assert.equal(shown.title, "Contextual fallback", key);
    assert.deepEqual(shown.topic, positionTopicPresentation(changed.title, changed.summary), key);
  }
});

test("unreviewed positions preserve the existing presentation", () => {
  const position = { id: "not-reviewed", title: "Official title", summary: "Original description" };
  assert.deepEqual(positionCardPresentation(position, "Contextual heading"), {
    title: "Contextual heading",
    summary: position.summary,
    topic: positionTopicPresentation(position.title, position.summary)
  });
});

test("November 3 keyboard-day batch is preserved exactly", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-03.json", import.meta.url))).cards;
  for (const card of batch) {
    const source = Object.fromEntries(["id", "sourceUrl", "positionType", "institution", "ssd", "location"].map(key => [key, card[key]]));
    Object.assign(source, card.original);
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source, ...card.proposal });
  }
});

test("priority batch matches its registry and both discovery surfaces reuse guarded copy", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-04.json", import.meta.url))).cards;
  assert.equal(batch.length, 10);
  for (const card of batch) assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  const detail = readFileSync(new URL("../app/positions/[id]/page.tsx", import.meta.url), 'utf8');
  const landing = readFileSync(new URL("../app/(seo)/[...slug]/page.tsx", import.meta.url), 'utf8');
  assert.match(detail, /positionCardPresentation\(item, positionTitleContext\(item, openPositions\)\.heading\)\.title/);
  assert.match(landing, /positionCardPresentation\(position, positionTitleContext\(position, openPositions\)\.heading\)\.title/);
  assert.match(landing, /positionCardPresentation\(position\)\.summary/);
});

test("Reviewed summaries are available only for exact-source records", () => {
  const record = applyVerifiedPositionEnrichment(positions.find(p => p.id === "mur-doctorates-320570"));
  assert.equal(reviewedPositionCardSummary(record), positionCardPresentation(record).summary);
  assert.ok(reviewedPositionCardSummary(record));
  assert.equal(reviewedPositionCardSummary({ ...record, summary: "Fonte aggiornata" }), null);
  assert.equal(reviewedPositionCardSummary({ ...record, id: "unknown" }), null);
});

test("November 7 copy matches its review registry and uses matching source fields", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-07.json", import.meta.url))).cards;
  assert.ok(batch.length > 0 && batch.length <= 10);
  for (const card of batch) {
    const record = positions.find(position => position.id === card.id);
    assert.ok(record, card.id);
    const source = applyVerifiedPositionEnrichment(record);
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, `${card.id}:${key}`);
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
});

test("December 2 priority copy matches its registry and preserves November 30", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-12-02.json", import.meta.url))).cards;
  const prior = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-30.json", import.meta.url))).cards;
  assert.equal(batch.length, 10);
  for (const card of [...prior, ...batch]) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id + ":" + key);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(reviewedPositionCardSummary(source), card.proposal.summary);
    assert.ok(card.proposal.summary.length <= 230);
    assert.equal(reviewedPositionCardSummary({ ...source, title: "Fonte aggiornata" }), null);
  }
});

test("December 5 priority copy matches its registry and preserves December 2", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-12-05.json", import.meta.url))).cards;
  const prior = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-12-02.json", import.meta.url))).cards;
  assert.equal(batch.length, 10);
  for (const card of [...prior, ...batch]) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id + ":" + key);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(reviewedPositionCardSummary(source), card.proposal.summary);
    assert.ok(card.proposal.summary.length <= 230);
    assert.equal(reviewedPositionCardSummary({ ...source, title: "Fonte aggiornata" }), null);
  }
});

test("November 30 priority copy matches its registry and preserves November 29", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-30.json", import.meta.url))).cards;
  const prior = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-29.json", import.meta.url))).cards;
  assert.equal(batch.length, 10);
  for (const card of [...prior, ...batch]) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id + ":" + key);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
    assert.ok(card.proposal.summary.length <= 230);
    assert.notEqual(positionCardPresentation({ ...source, title: "Fonte aggiornata" }).title, card.proposal.title);
  }
  assert.match(batch.find(card => card.id === "mur-fixed-term-researchers-154710").proposal.summary, /riservata.*193/);
});

test("November 29 priority copy matches its registry and preserves November 26", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-29.json", import.meta.url))).cards;
  const prior = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-26.json", import.meta.url))).cards;
  assert.equal(batch.length, 8);
  for (const card of [...prior, ...batch]) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id + ":" + key);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
    assert.ok(card.proposal.summary.length <= 230);
    assert.notEqual(positionCardPresentation({ ...source, title: "Fonte aggiornata" }).title, card.proposal.title);
  }
});

test("November 26 priority copy matches its registry and preserves November 24", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-26.json", import.meta.url))).cards;
  const prior = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-24.json", import.meta.url))).cards;
  assert.equal(batch.length, 7);
  for (const card of [...prior, ...batch]) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id + ":" + key);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
    assert.ok(card.proposal.summary.length <= 230);
  }
});

test("November 24 priority copy matches its registry and preserves November 22", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-24.json", import.meta.url))).cards;
  const prior = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-22.json", import.meta.url))).cards;
  assert.equal(batch.length, 6);
  for (const card of [...prior, ...batch]) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id + ":" + key);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
  assert.match(batch.find(card => card.id === "mur-fixed-term-researchers-154283").proposal.summary, /Riserva.*PNRR.*2026/);
});

test("November 22 editorial batch matches its registry and preserves November 21", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-22.json", import.meta.url))).cards;
  const prior = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-21.json", import.meta.url))).cards;
  assert.equal(batch.length, 6);
  for (const card of [...prior, ...batch]) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, card.id + ":" + key);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
});

test("November 11 exposed-card batch matches sources and preserves the November 7 release", () => {
  const batch = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-11.json", import.meta.url))).cards;
  const previous = JSON.parse(readFileSync(new URL("../docs/growth/copy-review-2026-11-07.json", import.meta.url))).cards;
  assert.equal(batch.length, 10);
  for (const card of [...previous, ...batch]) {
    assert.deepEqual(reviewedCardCopy.find(review => review.source.id === card.id), { source: card.source, ...card.proposal });
  }
  for (const card of batch) {
    const source = applyVerifiedPositionEnrichment(positions.find(position => position.id === card.id));
    for (const [key, value] of Object.entries(card.source)) assert.equal(source[key], value, `${card.id}:${key}`);
    assert.equal(positionCardPresentation(source).title, card.proposal.title);
    assert.equal(positionCardPresentation(source).summary, card.proposal.summary);
  }
});
