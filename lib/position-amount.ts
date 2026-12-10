type AmountEvidence = { raw: string; label: string; source: string };

// First observed in the 7 December 2026 MUR sync, compared by ID.
// Official pages checked on 8 December: "Importo annuale" and "Valuta".
// Null means the official record did not show a complete amount.
const verifiedAmounts: Readonly<Record<string, AmountEvidence | null | undefined>> = {
  // Official MUR and INFN figures differ in precision: withhold the amount.
  "mur-postdoc-assignments-321529": null,
  "mur-research-contracts-321520": { raw: "48.548 Euro", label: "48.548 € annui", source: "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/321520" },
  "mur-postdoc-assignments-321521": { raw: "40.824 Euro", label: "40.824 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321521" },
  "mur-postdoc-assignments-321522": { raw: "40.824 Euro", label: "40.824 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321522" },
  "mur-postdoc-assignments-321523": { raw: "48.548 Euro", label: "48.548 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321523" },
  "mur-postdoc-assignments-321524": { raw: "48.548 Euro", label: "48.548 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321524" },
  "mur-postdoc-assignments-321525": { raw: "48.548 Euro", label: "48.548 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321525" },
  "mur-postdoc-assignments-321526": { raw: "40.824 Euro", label: "40.824 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321526" },
  "mur-postdoc-assignments-321527": { raw: "48.548 Euro", label: "48.548 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321527" },
  "mur-postdoc-assignments-321528": { raw: "56.271 Euro", label: "56.271 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321528" },
  "mur-research-contracts-321533": null,
  "mur-research-contracts-321531": null,
  "mur-research-assignments-321530": null,
  "mur-research-assignments-321532": null,
  "mur-postdoc-assignments-320923": null,
  "mur-postdoc-assignments-320925": null,
  "mur-postdoc-assignments-321347": null,
  // First observed in the 8 December sync; official fields checked on 9 December.
  "mur-research-assignments-321540": { raw: "27.754 Euro", label: "27.754 € annui", source: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321540" },
  // First observed in the 9 December sync; official pages checked on 10 December.
  // Only unambiguous amounts with explicit currency and annual basis are displayed.
  "mur-postdoc-assignments-321565": null,
  "mur-postdoc-assignments-321600": { raw: "40.160 Euro", label: "40.160 € annui", source: "https://bandi.mur.gov.it/incarichipostdoc.php/public/fellowship/id_fellow/321600" },
  "mur-postdoc-assignments-321601": null,
  "mur-postdoc-assignments-321603": null,
  "mur-postdoc-assignments-321604": null,
  "mur-postdoc-assignments-321620": null,
  "mur-professor-calls-144045": null,
  "mur-professor-calls-155223": null,
  "mur-professor-calls-155224": null,
  "mur-research-assignments-320014": null,
  "mur-research-assignments-321561": { raw: "22.500 Euro", label: "22.500 € annui", source: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321561" },
  "mur-research-assignments-321564": { raw: "23.400 Euro", label: "23.400 € annui", source: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321564" },
  "mur-research-assignments-321566": null,
  "mur-research-assignments-321567": null,
  "mur-research-assignments-321602": null,
  "mur-research-assignments-321621": null,
  "mur-research-assignments-321622": null,
  "mur-research-assignments-321623": null,
  "mur-research-assignments-321640": { raw: "25.000 Euro", label: "25.000 € annui", source: "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321640" },
  "mur-research-contracts-321453": null,
  "mur-research-contracts-321560": { raw: "48.000 Euro", label: "48.000 € annui", source: "https://bandi.mur.gov.it/contrattidiricerca.php/public/fellowship/id_fellow/321560" },
  "mur-research-contracts-321562": null,
  "mur-research-contracts-321563": null,
  "mur-research-contracts-321580": null,
  "mur-research-contracts-321581": null,
  "mur-research-contracts-321605": null,
};

export function positionAmountLabel(position: { id: string; salaryOrAmount: string; sourceUrl: string; archivedAt?: string | null }): string | null {
  // INFN 29373/2026: the MUR value is the employer cost, not the gross award.
  if (!position.archivedAt &&
      position.id === "mur-research-assignments-321025" &&
      position.sourceUrl === "https://bandi.mur.gov.it/incarichidiricerca.php/public/fellowship/id_fellow/321025") return null;
  if (!Object.hasOwn(verifiedAmounts, position.id)) return position.salaryOrAmount;
  const evidence = verifiedAmounts[position.id];
  if (!evidence || evidence.raw !== position.salaryOrAmount || evidence.source !== position.sourceUrl) return null;
  return evidence.label;
}
