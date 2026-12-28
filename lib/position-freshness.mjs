// An editorial insertion date is separate from the official publication date.
// Never use updatedAt: a correction to an existing call is not a new call.
export function positionDiscoveryDate(position, editorialAdditions) {
  const inserted = editorialAdditions[position.id];
  return inserted && inserted > position.publishedAt ? inserted : position.publishedAt;
}

export function isNewPosition(position, today, editorialAdditions) {
  return positionDiscoveryDate(position, editorialAdditions).slice(0, 10) === today;
}

// Dates have day-level precision. Keep the badge on the discovery day and the
// two following calendar days, independently of the strictly daily count.
function calendarDay(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value
    ? timestamp
    : NaN;
}

export function positionFreshnessLabel(position, today, editorialAdditions) {
  const discovered = positionDiscoveryDate(position, editorialAdditions).slice(0, 10);
  const ageDays = (calendarDay(today) - calendarDay(discovered)) / 86_400_000;
  if (!Number.isInteger(ageDays) || ageDays < 0 || ageDays >= 3) return null;
  if (ageDays === 0) return position.publishedAt.slice(0, 10) === today ? "Nuova oggi" : "Aggiunta oggi";
  return "Nuovo";
}
