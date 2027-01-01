import { AssistantFace, FaceDefinitions } from "./assistant-face";
import styles from "./assistant-panel.module.css";
import { answer, spokenLines } from "./data/conversation";
import { Draft } from "./draft";
import { HangUpIcon, MicrophoneIcon, SignalIcon } from "./icons";
import { follow } from "./motion/motion";
import { SpokenText } from "./spoken-text";

/**
 * The dark panel of the two assistants. It is as tall as it gets; while there
 * is no draft, its upper part is moved down behind the edge.
 */
export function AssistantPanel() {
  return (
    <div className={styles.place} {...follow("panelPlace")}>
      <div className={styles.tallShadow} {...follow("tallPanelShadow")} />
      <div className={styles.shortShadow} {...follow("shortPanelShadow")} />
      <div className={styles.panel}>
        <div className={styles.upperPart} {...follow("panelGrowth")}>
          <span className={styles.windowButtons} />
          <span className={styles.handle} />
          <Draft />
        </div>
        <div className={styles.lowerPart} />
        <div className={styles.spoken} {...follow("spokenWords")}>
          <SpokenText
            lines={spokenLines.wide}
            track="wideLines"
            className={styles.wideText}
          />
          <SpokenText
            lines={spokenLines.narrow}
            track="narrowLines"
            className={styles.narrowText}
          />
        </div>
        <p className={styles.answer} {...follow("answer")}>
          {answer}
        </p>
        <Status />
        <SignalIcon className={styles.signal} />
        <span className={styles.microphone}>
          <MicrophoneIcon />
        </span>
        <span className={styles.hangUp}>
          <HangUpIcon />
        </span>
        <span className={styles.activeFace} />
        <AssistantFace assistant="developer" />
        <AssistantFace assistant="consultant" />
      </div>
      <FaceDefinitions />
    </div>
  );
}

/** Who is at work, and what they are doing. */
function Status() {
  return (
    <>
      <b className={styles.name} {...follow("consultantPresent")}>
        Consultant
      </b>
      <b
        className={`${styles.name} ${styles.passing}`}
        {...follow("developerPresent")}
      >
        Developer
      </b>
      <span
        className={`${styles.activity} ${styles.passing}`}
        {...follow("listening")}
      >
        Listening
      </span>
      <span className={styles.activity} {...follow("thinking")}>
        Thinking
      </span>
      <span
        className={`${styles.activity} ${styles.passing}`}
        {...follow("speaking")}
      >
        Speaking
      </span>
      <span
        className={`${styles.activity} ${styles.passing}`}
        {...follow("developerPresent")}
      >
        Making the change
      </span>
    </>
  );
}
