export const december2026Insight = {
  path: "/insights/2026-12",
  month: "Dicembre 2026",
  title: "Ricerca universitaria: dicembre in 649 schede",
  summary: "199 incarichi, 146 postdoc e 117 dottorati nel catalogo a copertura parziale."
} as const;

export const november2026Insight = {
  path: "/insights/2026-11",
  month: "Novembre 2026",
  title: "Ricerca universitaria: novembre in 992 schede",
  summary: "409 incarichi di ricerca. L’IA ricorre nei testi di otto aree disciplinari."
} as const;

export const october2026Insight = {
  path: "/insights/2026-10",
  month: "Ottobre 2026",
  title: "Ottobre: cosa emerge dai bandi raccolti",
  summary: "Posizioni, settori e temi in 929 schede del catalogo."
} as const;

// Newest first. Each edition keeps its permanent URL.
export const insightEditions = [
  december2026Insight,
  november2026Insight,
  october2026Insight,
  {
    path: "/insights/2026-09",
    month: "Settembre 2026",
    title: "Ricerca universitaria: settembre in 984 schede",
    summary: "Posizioni, settori e temi del mese."
  }
] as const;

export const latestInsight = insightEditions[0];
