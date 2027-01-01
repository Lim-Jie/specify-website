import { spokenLines } from "../data/conversation";
import { startOf } from "./timeline";

/** Silence before the first word and after the last one. */
const PAUSE = 0.45;

const wordCount = spokenLines.wide.flat().length;
const firstWordAt = startOf.speaking + PAUSE;
const lastWordAt = startOf.thinking - PAUSE;
const pace = (lastWordAt - firstWordAt) / (wordCount - 1);

/** The second of the loop at which a word is said, counted from 0. */
export function wordSaidAt(index: number): number {
  return firstWordAt + index * pace;
}

/** The index of the first word in each line. */
export function lineStarts(lines: readonly (readonly string[])[]): number[] {
  let index = 0;
  return lines.map((line) => {
    const start = index;
    index += line.length;
    return start;
  });
}
