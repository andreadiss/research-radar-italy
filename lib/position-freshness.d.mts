type PositionDates = { id: string; publishedAt: string };
export function positionDiscoveryDate(position: PositionDates, editorialAdditions: Record<string, string>): string;
export function isNewPosition(position: PositionDates, today: string, editorialAdditions: Record<string, string>): boolean;
export function positionFreshnessLabel(position: PositionDates, today: string, editorialAdditions: Record<string, string>): string | null;
export function positionFreshnessSummary(openPositions: readonly PositionDates[], today: string, editorialAdditions: Record<string, string>): { todayCount: number; recentCount: number; homeLabel: string | null };
