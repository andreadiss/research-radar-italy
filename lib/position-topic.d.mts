import type { Position } from "./types";

export function doctoralCourses(position: Position): { code: string; name: string; places: number }[] | null;
export function doctoralCallUrl(position: Position): string | null;

export type PositionTopicPresentation = {
  label: string;
  text: string;
};

export function positionTopicPresentation(
  title: string | null | undefined,
  summary: string | null | undefined,
  active?: boolean
): PositionTopicPresentation;
