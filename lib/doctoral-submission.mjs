// Albo 150/2026 (1 December), protocol 4507, art. 3 pp. 7–8.
// https://www.conservatoriocagliari.it/dettagli/bando/2271
// Notice 163/2026 concerns DOT26SHLAN, not this course. No inference about places.
const cagliari = {
  "id": "mur-doctorates-321281",
  "title": "BANDO DI CONCORSO PER L’AMMISSIONE AL CORSO DI DOTTORATO IN “LA COMPOSIZIONE MUSICALE COME ECOSISTEMA SONORO: PROCESSI CREATIVI TRA SCRITTURA STRUMENTALE, TECNOLOGIE DIGITALI E INTELLIGENZA ARTIFICIALE” (DOT2684YBC)",
  "institution": "MUR e Conservatorio di Musica di Cagliari",
  "positionType": "PhD",
  "location": "Cagliari",
  "sourceUrl": "https://bandi.mur.gov.it/doctorate.php/public/fellowship/id_fellow/321281",
  "deadline": "2026-12-31",
  "summary": "È indetta la procedura selettiva per l’ammissione al corso di dottorato di ricerca AFAM in “La composizione musicale come ecosistema sonoro: processi creativi tra scrittura strumentale, tecnologie digitali e intelligenza artificiale” (DOT2684YBC), XLII Ciclo (2026/2027 – 2028/2029), con sede amministrativa presso il Conservatorio di Musica “Giovanni Pierluigi da Palestrina” di Cagliari. Il corso di dottorato è istit...",
  "ssd": "- Composizione"
};

// Presentation only: keep the imported source and copy fingerprints untouched.
export function withDoctoralSubmission(position) {
  if (position.id !== cagliari.id || position.archivedAt ||
      !Object.entries(cagliari).every(([key, value]) => position[key] === value) ||
      !["2026-12-31", "2026-12-01"].includes(position.publishedAt) ||
      !["Sicilia", "Sardegna"].includes(position.region) ||
      position.requirements?.length !== 1 ||
      position.requirements[0] !== "protocollo@conservatoriocagliari.eu") return position;
  return {
    ...position,
    region: "Sardegna",
    publishedAt: "2026-12-01",
    verificationUrl: "https://www.conservatoriocagliari.it/download/p1k8ol8gd8188j14puomi1p9mlan3.pdf",
    requirements: ["Verifica i titoli di accesso e le condizioni di ammissione nell’art. 2 del bando."],
    submission: {
      time: "17:00",
      closesAt: "2026-12-31T17:00:00+01:00",
      pec: position.requirements[0]
    }
  };
}
