import type { CSSProperties } from "react";
import { LOOP_LENGTH, OPENS_AT } from "./timeline";
import { tracks, type Track, type TrackName } from "./tracks";

/** Props that let an element follow a track: `<div {...follow("sheet")}>`. */
export function follow(name: TrackName) {
  return { "data-motion": name };
}

/** Starts a track that begins with something said at this second of the loop. */
export function startingAt(second: number): CSSProperties {
  // One loop early, so that it is already under way when the page opens.
  return { animationDelay: seconds(second - OPENS_AT - LOOP_LENGTH) };
}

/** The keyframes of all tracks. Without motion, the draft waits in the panel. */
export function MotionStyles() {
  const rules = Object.entries(tracks).map(([name, track]) =>
    toCss(name, track),
  );
  return (
    <style href="demo-motion" precedence="default">
      {`@media (prefers-reduced-motion:no-preference){${rules.join("")}}`}
    </style>
  );
}

function toCss(name: string, { easing, frames }: Track): string {
  assertInOrder(name, frames);
  const keyframes = frames.map(({ at, easing: toNext, ...look }) => {
    const selector = [at].flat().map(percentage).join(",");
    const style = { ...look, "animation-timing-function": toNext };
    const declarations = Object.entries(style)
      .filter(([, value]) => value !== undefined)
      .map(([property, value]) => `${property}:${value}`);
    return `${selector}{${declarations.join(";")}}`;
  });
  const timing = `${seconds(LOOP_LENGTH)} ${easing} ${seconds(-OPENS_AT)} infinite`;
  return (
    `@keyframes demo-${name}{${keyframes.join("")}}` +
    `[data-motion=${name}]{animation:demo-${name} ${timing}}`
  );
}

/** Stops the build when a moment became too short for what happens in it. */
function assertInOrder(name: string, frames: Track["frames"]) {
  const times = frames.flatMap(({ at }) => at).map(round);
  const inOrder = times.every((time, i) => i === 0 || time >= times[i - 1]!);
  if (!inOrder || times.at(-1)! > round(LOOP_LENGTH)) {
    throw new Error(
      `A moment in timeline.ts is too short for the track "${name}".`,
    );
  }
}

const round = (value: number) => Number(value.toFixed(3));
const seconds = (value: number) => `${round(value)}s`;
const percentage = (second: number) =>
  `${round((second / LOOP_LENGTH) * 100)}%`;
