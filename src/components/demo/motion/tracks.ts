import { spokenLines } from "../data/conversation";
import { lineStarts, wordSaidAt } from "./spoken-words";
import { LOOP_LENGTH, startOf } from "./timeline";

type Look = { opacity?: number; transform?: string };
type Frame = Look & {
  /** Seconds of the loop, one or several with the same look. */
  at: number | number[];
  /** The easing from here to the next frame. */
  easing?: string;
};
export type Track = { frames: Frame[]; easing: string };
type Span = [start: number, end: number];

const EASE = "ease";
const SETTLE = "cubic-bezier(.22,1,.36,1)";
const AT_ONCE = "step-end";
const INSTANT = 0.01;

const s = startOf;

/** The panel drops the written change, and the sheet lies over it. */
const draftCloses: Span = [s.sent + 0.05, s.sent + 0.05 + INSTANT];
/** The sheet is out of sight, so its title and buttons can start over. */
const sheetIsGone = s.flag + 0.65;

/** Begins and ends the loop with the same look, so it repeats without a jump. */
function track(rest: Look, frames: Frame[], easing = EASE): Track {
  return {
    easing,
    frames: [{ at: 0, ...rest }, ...frames, { at: LOOP_LENGTH, ...rest }],
  };
}

function fade(from: number, to: number, [a, b]: Span, [c, d]: Span): Track {
  return track({ opacity: from }, [
    { at: a, opacity: from },
    { at: [b, c], opacity: to },
    { at: d, opacity: from },
  ]);
}

const fadeIn = (enter: Span, leave: Span) => fade(0, 1, enter, leave);
const fadeOut = (leave: Span, enter: Span) => fade(1, 0, leave, enter);

function switchTo(from: number, to: number, [start, end]: Span): Track {
  return track(
    { opacity: from },
    [
      { at: start, opacity: to },
      { at: end, opacity: from },
    ],
    AT_ONCE,
  );
}

const visibleBetween = (start: number, end: number) =>
  switchTo(0, 1, [start, end]);
const hiddenBetween = (start: number, end: number) =>
  switchTo(1, 0, [start, end]);

const scale = (factor: number) => `scale(${factor})`;
const scaleY = (factor: number) => `scaleY(${factor})`;
const moveY = (distance: string) => `translateY(${distance})`;

/** Moves the spoken text up by a line when the first word of a line is said. */
function scrollLines(lines: string[][]): Track {
  const below = (count: number) => moveY(`calc(var(--line-height) * ${count})`);
  const [, ...laterLines] = lineStarts(lines);
  return track(
    { transform: below(laterLines.length) },
    laterLines.map((word, index) => ({
      at: wordSaidAt(word),
      transform: below(laterLines.length - 1 - index),
    })),
    AT_ONCE,
  );
}

const face = (distance: string) => `translateY(${distance}) scale(.905)`;
const WAITING_FACE = face("var(--waiting-face)");
const HALF_WAY_FACE = face("-55px");
const LIFTED_FACE = face("calc(var(--waiting-face) - var(--panel-growth))");

/**
 * Every animation that follows the timeline. CSS reads the distances in var()
 * from the stage, because they differ between a wide and a narrow one.
 */
export const tracks = {
  // The panel
  panelPlace: track(
    { transform: moveY("calc(var(--panel-lift) * -1)") },
    [
      {
        at: s.makingTheChange,
        transform: moveY("calc(var(--panel-lift) * -1)"),
      },
      { at: [s.makingTheChange + 0.9, s.reset], transform: "none" },
      {
        at: s.reset + 0.5,
        transform: moveY("calc(var(--panel-lift) * -1)"),
      },
    ],
    "cubic-bezier(.45,.05,.25,1)",
  ),
  panelGrowth: track(
    { transform: moveY("var(--panel-growth)") },
    [
      { at: s.draft, transform: moveY("var(--panel-growth)") },
      { at: [s.draft + 0.4, draftCloses[0]], transform: "none" },
      { at: draftCloses[1], transform: moveY("var(--panel-growth)") },
    ],
    SETTLE,
  ),
  tallPanelShadow: fadeIn([s.draft, s.draft + 0.3], draftCloses),
  shortPanelShadow: fadeOut([s.draft, s.draft + 0.3], draftCloses),
  draft: fadeIn([s.draft + 0.1, s.draft + 0.35], draftCloses),
  draftHover: fadeIn([s.wholeChange - 0.35, s.wholeChange - 0.29], draftCloses),

  // The words
  spokenWords: fadeIn(
    [s.speaking + 0.35, s.speaking + 0.36],
    [s.answering - 0.1, s.answering - 0.04],
  ),
  spokenWord: {
    easing: "linear",
    frames: [
      { at: [0, LOOP_LENGTH / 2], opacity: 1 },
      { at: [LOOP_LENGTH / 2 + INSTANT / 2, LOOP_LENGTH], opacity: 0 },
    ],
  },
  cursorBeforeNextWord: {
    easing: "linear",
    frames: [
      { at: [0, LOOP_LENGTH / 2], opacity: 0 },
      { at: [LOOP_LENGTH / 2 + INSTANT / 2, LOOP_LENGTH], opacity: 1 },
    ],
  },
  lastCursor: hiddenBetween(s.thinking, s.answering + 0.6),
  wideLines: scrollLines(spokenLines.wide),
  narrowLines: scrollLines(spokenLines.narrow),
  answer: fadeIn([s.answering, s.answering + 0.06], [s.reset, s.reset + 0.3]),
  speakerBars: track({ transform: scaleY(0.2) }, [
    { at: s.speaking + 0.35, transform: scaleY(0.2) },
    { at: [s.speaking + 0.5, s.thinking - 0.3], transform: scaleY(1) },
    { at: s.thinking - 0.05, transform: scaleY(0.2) },
  ]),

  // Who works, and on what
  consultantPresent: hiddenBetween(s.makingTheChange, s.changeMade),
  developerPresent: visibleBetween(s.makingTheChange, s.changeMade),
  listening: hiddenBetween(s.thinking, draftCloses[0]),
  thinking: track(
    { opacity: 0 },
    [
      { at: s.thinking, opacity: 1 },
      { at: s.answering, opacity: 0 },
      { at: s.changeMade, opacity: 1 },
      { at: draftCloses[0], opacity: 0 },
    ],
    AT_ONCE,
  ),
  speaking: visibleBetween(s.answering, s.makingTheChange),
  noChanges: hiddenBetween(s.makingTheChange, s.reset + 0.2),
  oneChange: visibleBetween(s.changeMade, s.reset + 0.2),

  // The two faces change places while the Developer works
  consultantPlace: track(
    { transform: "none" },
    [
      { at: s.makingTheChange, transform: "none" },
      {
        at: [s.makingTheChange + 0.56, s.changeMade + 0.24],
        transform: face("-101px"),
      },
      { at: s.draft + 0.1, transform: "none" },
    ],
    SETTLE,
  ),
  developerPlace: track(
    { transform: WAITING_FACE },
    [
      { at: s.makingTheChange, transform: WAITING_FACE },
      { at: s.makingTheChange + 0.24, transform: HALF_WAY_FACE },
      { at: [s.makingTheChange + 0.8, s.changeMade], transform: "none" },
      { at: s.changeMade + 0.24, transform: HALF_WAY_FACE },
      { at: s.draft, transform: WAITING_FACE },
      { at: [s.draft + 0.4, draftCloses[0]], transform: LIFTED_FACE },
      { at: draftCloses[1], transform: WAITING_FACE },
    ],
    SETTLE,
  ),
  consultantFeatures: fadeIn(
    [s.makingTheChange + 0.05, s.makingTheChange + 0.5],
    [s.changeMade + 0.24, s.changeMade + 0.34],
  ),
  developerFeatures: fadeOut(
    [s.makingTheChange + 0.24, s.makingTheChange + 0.34],
    [s.changeMade + 0.05, s.changeMade + 0.5],
  ),
  consultantVoice: track({ transform: scale(1.06) }, [
    { at: s.speaking + 0.4, transform: scale(1.06) },
    { at: [s.speaking + 0.6, s.thinking - 0.2], transform: scale(1.1) },
    { at: [s.thinking + 0.1, s.answering], transform: scale(1) },
    { at: [s.answering + 0.15, s.answering + 0.35], transform: scale(1.2) },
    { at: [s.answering + 0.47, s.answering + 0.5], transform: scale(1.1) },
    { at: [s.answering + 0.65, s.answering + 0.8], transform: scale(1.21) },
    { at: [s.makingTheChange, s.reset + 0.2], transform: scale(1) },
    { at: s.reset + 0.5, transform: scale(1.06) },
  ]),
  developerWork: track({ transform: scale(1) }, [
    { at: s.makingTheChange + 0.7, transform: scale(1) },
    {
      at: [s.makingTheChange + 1, s.makingTheChange + 1.5],
      transform: scale(1.14),
    },
    {
      at: [s.makingTheChange + 1.9, s.makingTheChange + 2],
      transform: scale(1.05),
    },
    { at: s.changeMade - 0.1, transform: scale(1) },
  ]),
  consultantWaves: track({ transform: scaleY(0.95) }, [
    { at: s.speaking + 0.4, transform: scaleY(0.95) },
    { at: [s.speaking + 0.7, s.thinking - 0.2], transform: scaleY(1.1) },
    { at: [s.thinking + 0.3, s.answering], transform: scaleY(0.95) },
    { at: [s.answering + 0.2, s.answering + 0.9], transform: scaleY(1.3) },
    { at: s.makingTheChange + 0.2, transform: scaleY(0.95) },
  ]),
  developerWaves: track({ transform: scaleY(0.7) }, [
    { at: s.makingTheChange + 0.5, transform: scaleY(0.7) },
    {
      at: [s.makingTheChange + 0.9, s.changeMade - 0.3],
      transform: scaleY(1.15),
    },
    { at: s.changeMade + 0.1, transform: scaleY(0.7) },
  ]),

  // The page under review
  pageScroll: track(
    { transform: "none" },
    [
      { at: s.makingTheChange + 0.8, transform: "none" },
      {
        at: [s.makingTheChange + 1.3, s.reset],
        transform: moveY("calc(var(--page-scroll) * -1)"),
      },
      { at: s.reset + 0.5, transform: "none" },
    ],
    "cubic-bezier(.45,.05,.25,1)",
  ),
  developerPointer: track(
    { transform: moveY("157px") },
    [
      { at: s.makingTheChange + 0.7, transform: moveY("157px") },
      { at: [s.makingTheChange + 1.5, s.reset], transform: "none" },
      { at: s.reset + 0.55, transform: moveY("157px") },
    ],
    SETTLE,
  ),
  newButton: fadeIn(
    [s.makingTheChange + 1.5, s.makingTheChange + 1.65],
    [s.reset, s.reset + 0.3],
  ),
  outline: fadeIn(
    [s.makingTheChange + 1.6, s.makingTheChange + 1.8],
    [s.sent + 0.15, s.sent + 0.15 + INSTANT],
  ),
  flag: fadeIn([s.flag + 0.25, s.flag + 0.4], [s.reset, s.reset + 0.3]),

  // The sheet
  backdrop: fadeIn(
    [s.wholeChange, s.wholeChange + 0.2],
    [s.flag, s.flag + 0.2],
  ),
  sheet: track({ transform: "translateX(101%)" }, [
    {
      at: s.wholeChange,
      transform: "translateX(101%)",
      easing: "cubic-bezier(.32,.72,0,1)",
    },
    { at: s.wholeChange + 0.26, transform: "none" },
    { at: s.flag, transform: "none", easing: "ease-in" },
    { at: s.flag + 0.2, transform: "translateX(101%)" },
  ]),
  acceptTitle: hiddenBetween(s.sending, sheetIsGone),
  sendingTitle: visibleBetween(s.sending, s.sent),
  sentTitle: visibleBetween(s.sent, sheetIsGone),
  discardButton: hiddenBetween(s.sending, sheetIsGone),
  acceptButton: hiddenBetween(s.sending, sheetIsGone),
  sheetFooter: track(
    { transform: "none" },
    [
      { at: s.sending, transform: moveY("38px") },
      { at: sheetIsGone, transform: "none" },
    ],
    AT_ONCE,
  ),
  acceptShade: track({ opacity: 0 }, [
    { at: s.sending - 0.3, opacity: 0 },
    { at: [s.sending - 0.25, s.sending - 0.13], opacity: 0.06 },
    { at: [s.sending - 0.09, s.sending - 0.01], opacity: 0.18 },
    { at: s.sending, opacity: 0 },
  ]),

  // Maya's pointer, which goes to the draft and then to Accept
  pointer: fadeIn(
    [s.wholeChange - 1.35, s.wholeChange - 1.15],
    [s.flag, s.flag + 0.2],
  ),
  pointerAcross: pointerPath({
    axis: "X",
    from: "calc(var(--pointer-from-x) * -1)",
    accept: "var(--pointer-accept-x)",
    away: "calc(var(--pointer-accept-x) - 26px)",
    easings: ["cubic-bezier(.5,0,.15,1)", "cubic-bezier(.45,0,.15,1)"],
  }),
  pointerDown: pointerPath({
    axis: "Y",
    from: "90px",
    accept: "var(--pointer-accept-y)",
    away: "calc(var(--pointer-accept-y) - 40px)",
    easings: ["cubic-bezier(.3,.1,.2,1)", "cubic-bezier(.65,0,.3,1)"],
  }),
  pointerPress: track(
    { transform: scale(1) },
    [s.wholeChange - 0.2, s.sending - 0.15].flatMap((press) => [
      { at: press, transform: scale(1) },
      { at: [press + 0.08, press + 0.1], transform: scale(0.84) },
      { at: press + 0.24, transform: scale(1) },
    ]),
    "ease-out",
  ),
} satisfies Record<string, Track>;

export type TrackName = keyof typeof tracks;

type PointerPath = {
  axis: "X" | "Y";
  from: string;
  accept: string;
  away: string;
  easings: [toDraft: string, toAccept: string];
};

// The pointer is out of sight when the loop ends, so it may end elsewhere.
function pointerPath(path: PointerPath): Track {
  const move = (distance: string) => `translate${path.axis}(${distance})`;
  const [toDraft, toAccept] = path.easings;
  const draft = move("0px");
  return {
    easing: EASE,
    frames: [
      { at: 0, transform: move(path.from) },
      { at: s.wholeChange - 1.3, transform: move(path.from), easing: toDraft },
      { at: s.wholeChange - 0.25, transform: draft },
      { at: s.accept, transform: draft, easing: toAccept },
      { at: s.sending - 0.2, transform: move(path.accept) },
      {
        at: s.sent + 0.05,
        transform: move(path.accept),
        easing: "cubic-bezier(.45,.05,.25,1)",
      },
      { at: [s.sent + 0.75, LOOP_LENGTH], transform: move(path.away) },
    ],
  };
}
