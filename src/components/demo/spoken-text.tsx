import { follow, startingAt } from "./motion/motion";
import { lineStarts, wordSaidAt } from "./motion/spoken-words";
import type { TrackName } from "./motion/tracks";
import styles from "./spoken-text.module.css";

type SpokenTextProps = {
  lines: string[][];
  track: TrackName;
  className?: string;
};

/**
 * Words that come in as they are said, each with the text cursor behind it. The
 * next word covers that cursor, except at the end of a line, where it is hidden.
 */
export function SpokenText({ lines, track, className }: SpokenTextProps) {
  const starts = lineStarts(lines);
  return (
    <p className={`${styles.text} ${className ?? ""}`} {...follow(track)}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className={styles.line}>
          {line.map((word, wordIndex) => {
            const index = (starts[lineIndex] ?? 0) + wordIndex;
            const endsLine = wordIndex === line.length - 1;
            const endsText = endsLine && lineIndex === lines.length - 1;
            return (
              <span
                key={index}
                className={styles.word}
                style={startingAt(wordSaidAt(index))}
                {...follow("spokenWord")}
              >
                {word}
                {endsText ? (
                  <i className={styles.cursor} {...follow("lastCursor")} />
                ) : endsLine ? (
                  <i
                    className={styles.cursor}
                    style={startingAt(wordSaidAt(index + 1))}
                    {...follow("cursorBeforeNextWord")}
                  />
                ) : (
                  <i className={styles.cursor} />
                )}
              </span>
            );
          })}
        </span>
      ))}
    </p>
  );
}
