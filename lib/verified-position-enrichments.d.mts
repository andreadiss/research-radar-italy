import type { Position } from "./types";

export function applyVerifiedPositionEnrichment(position: Position): Position;
export function matchesVerifiedCall(position: { id: string }): boolean;
export function verifiedDeadlineTime(position: { id: string }): string | null;
