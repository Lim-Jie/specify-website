import { speaker } from "./data/conversation";
import { follow } from "./motion/motion";
import styles from "./speaker-caption.module.css";

/** Who is speaking, with bars that move with the voice. */
export function SpeakerCaption() {
  return (
    <div className={styles.place} aria-hidden="true">
      <p className={styles.caption}>
        <span className={styles.bars} {...follow("speakerBars")}>
          <i className={styles.bar} />
          <i className={styles.bar} />
          <i className={styles.bar} />
          <i className={styles.bar} />
          <i className={styles.bar} />
        </span>
        {speaker.name},<span className={styles.role}>{speaker.role}</span>
      </p>
    </div>
  );
}
