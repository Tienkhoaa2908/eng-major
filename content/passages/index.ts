import type { Passage } from "../../lib/content-types";
import { sharpeRatio } from "./sharpe-ratio";

export const passages: Passage[] = [sharpeRatio];

export function getPassage(id: string): Passage | undefined {
  return passages.find((p) => p.id === id);
}
