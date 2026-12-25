// An editorial insertion date is separate from the official publication date.
// Never use updatedAt: a correction to an existing call is not a new call.
export function positionDiscoveryDate(position, editorialAdditions) {
  const inserted = editorialAdditions[position.id];
  return inserted && inserted > position.publishedAt ? inserted : position.publishedAt;
}

export function isNewPosition(position, today, editorialAdditions) {
  return positionDiscoveryDate(position, editorialAdditions).slice(0, 10) === today;
}
