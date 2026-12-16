function normalized(value) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("it");
}

function doctorateReference(position) {
  const number = /^mur-doctorates-(\d+)$/.exec(position.id)?.[1];
  return position.positionType === "PhD" && number &&
    position.sourceUrl === `https://bandi.mur.gov.it/doctorate.php/public/fellowship/id_fellow/${number}`
    ? `MUR ${number}` : null;
}

export function positionTitleContext(position, openPositions) {
  const original = { heading: position.title, metadataSubject: position.title };
  const reference = doctorateReference(position);
  if (reference && openPositions.some(item => item.id === position.id) &&
      openPositions.some(item => item.id !== position.id && doctorateReference(item) &&
        normalized(item.title) === normalized(position.title) &&
        ["institution", "location", "deadline", "discipline", "ssd", "summary"]
          .every(key => item[key] === position[key]))) {
    // Disambiguate records, not research projects. Keep the official title on the detail page.
    return { ...original, heading: `${position.title} — ${reference}`, murReference: reference };
  }
  const sector = position.ssd?.trim().replace(/\s+/g, " ");
  if (!sector || sector === "-" || !openPositions.some((item) => item.id === position.id)) return original;

  const title = normalized(position.title);
  const hasSameOfficialTitle = openPositions.some((item) =>
    item.id !== position.id && normalized(item.title) === title
  );
  if (!hasSameOfficialTitle) return original;

  return {
    heading: `${position.title} — ${sector}`,
    metadataSubject: `${position.positionType} — ${sector}`
  };
}
