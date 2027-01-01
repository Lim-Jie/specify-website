/**
 * The moments of the demo in their order, and how many seconds each one lasts.
 * Change a number and every later moment, and the whole loop, moves with it. A
 * moment that becomes too short for what happens in it stops the build.
 */
const durations = {
  /** Maya speaks. Her words spread over this time. */
  speaking: 3.9,
  thinking: 0.5,
  answering: 1.1,
  /** The Developer takes over and the button appears on the page. */
  makingTheChange: 2.4,
  changeMade: 0.7,
  /** The written change opens in the panel, and Maya goes to it. */
  draft: 1.75,
  /** The sheet with the before and the after. */
  wholeChange: 2.3,
  /** Maya moves to Accept and presses it. */
  accept: 1.1,
  sending: 0.7,
  sent: 0.9,
  /** The sheet is closed and a flag marks the change. */
  flag: 1.55,
  /** Everything returns to where the loop begins. */
  reset: 0.6,
};

export type Moment = keyof typeof durations;

/** The second of the loop at which the demo opens, with Maya already speaking. */
export const OPENS_AT = 1.45;

function addUp() {
  const starts = {} as Record<Moment, number>;
  let elapsed = 0;
  for (const moment of Object.keys(durations) as Moment[]) {
    starts[moment] = elapsed;
    elapsed += durations[moment];
  }
  return { starts, total: elapsed };
}

const { starts, total } = addUp();

/** The second of the loop at which each moment begins. */
export const startOf: Readonly<Record<Moment, number>> = starts;

/** The length of the whole loop in seconds. */
export const LOOP_LENGTH = total;
