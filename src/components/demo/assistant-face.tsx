import styles from "./assistant-face.module.css";
import { follow } from "./motion/motion";
import type { TrackName } from "./motion/tracks";

type Assistant = "consultant" | "developer";

type FaceParts = {
  features: string;
  tracks: Record<"place" | "ball" | "waves" | "features", TrackName>;
};

const faces: Record<Assistant, FaceParts> = {
  consultant: {
    features:
      "M5.3 8.6q1.9-1.5 3.8 0M14.9 8.6q1.9-1.5 3.8 0M14.3 12.6a2.9 2.9 0 1 0 0 4.4",
    tracks: {
      place: "consultantPlace",
      ball: "consultantVoice",
      waves: "consultantWaves",
      features: "consultantFeatures",
    },
  },
  developer: {
    features:
      "M4.9 8.2h0M7.2 8.2h2.1M14.7 8.2h2.1M19.1 8.2h0M10.1 12v5.6h1.5a2.8 2.8 0 0 0 0-5.6z",
    tracks: {
      place: "developerPlace",
      ball: "developerWork",
      waves: "developerWaves",
      features: "developerFeatures",
    },
  },
};

/** Each wave is a filled shape with a brighter line along its upper edge. */
const waves = [
  {
    id: "face-wave-slow",
    shape:
      "M1 51C5 50 18 44 26 43.5C34 43 42 44 50 47C58 50 66 59.5 74 60C82 60.5 95 52.5 99 51C95 52 82 61 74 58.5C66 56 58 38.5 50 36C42 33.5 34 40 26 42.5C18 45 5 49.5 1 51Z",
    edge: "M1 51C5 50 18 44 26 43.5C34 43 42 44 50 47C58 50 66 59.5 74 60C82 60.5 95 52.5 99 51",
  },
  {
    id: "face-wave-slowest",
    shape:
      "M1 53C5 54 18 58 26 57.5C34 57 42 53 50 50.5C58 48 66 42.5 74 43C82 43.5 95 51.5 99 53C95 51.5 82 46 74 44C66 42 58 38 50 40C42 42 34 53 26 55C18 57 5 53.5 1 53Z",
    edge: "M1 53C5 54 18 58 26 57.5C34 57 42 53 50 50.5C58 48 66 42.5 74 43C82 43.5 95 51.5 99 53",
  },
  {
    id: "face-wave-fast",
    shape:
      "M1 54.5C5 54 18 52.5 26 50.5C34 48.5 42 41 50 42C58 43 66 53.5 74 55.5C82 57.5 95 54.5 99 54.5C95 53.5 82 49.5 74 48C66 46.5 58 44 50 45.5C42 47 34 57 26 58.5C18 60 5 55 1 54.5Z",
    edge: "M1 54.5C5 54 18 52.5 26 50.5C34 48.5 42 41 50 42C58 43 66 53.5 74 55.5C82 57.5 95 54.5 99 54.5",
  },
];

/** The colours along a wave, which the style sheet picks by these ids. */
const wavePaints = [
  { id: "face-paint-consultant", color: "#1a37b0", glow: "#36c2e8" },
  { id: "face-paint-developer", color: "#a82a0a", glow: "#ffb42c" },
];

/** A ball with moving waves that shows who of the two assistants is at work. */
export function AssistantFace({ assistant }: { assistant: Assistant }) {
  const { features, tracks } = faces[assistant];
  return (
    <div className={styles[assistant]} {...follow(tracks.place)}>
      <div className={styles.ball} {...follow(tracks.ball)}>
        <div className={styles.waves} {...follow(tracks.waves)}>
          {waves.map(({ id }) => (
            <svg key={id} className={styles.wave}>
              <use href={`#${id}`} />
            </svg>
          ))}
        </div>
      </div>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#101010"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.features}
        {...follow(tracks.features)}
      >
        <path d={features} />
      </svg>
    </div>
  );
}

/** The drawings that both faces share. */
export function FaceDefinitions() {
  return (
    <svg width="0" height="0" className={styles.definitions}>
      <defs>
        {wavePaints.map(({ id, color, glow }) => (
          <linearGradient key={id} id={id}>
            <stop stopColor={color} stopOpacity="0" />
            <stop stopColor={color} offset=".12" />
            <stop stopColor={color} offset=".5" />
            <stop stopColor={glow} offset=".72" stopOpacity=".6" />
            <stop stopColor={color} offset=".88" />
            <stop stopColor={color} offset="1" stopOpacity="0" />
          </linearGradient>
        ))}
        <filter id="face-blur" y="-50%" height="200%">
          <feGaussianBlur stdDeviation=".7" />
        </filter>
      </defs>
      {waves.map(({ id, shape, edge }) => (
        <symbol key={id} id={id} viewBox="0 0 100 100">
          <path d={shape} className={styles.waveShape} opacity=".2" />
          <path
            d={edge}
            className={styles.waveEdge}
            fill="none"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity=".75"
            filter="url(#face-blur)"
          />
        </symbol>
      ))}
    </svg>
  );
}
