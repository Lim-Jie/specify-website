import { AssistantPanel } from "./assistant-panel";
import { ChangeSheet } from "./change-sheet";
import { frontDeskFont } from "./front-desk-font";
import { FrontDeskPage } from "./front-desk-page";
import { LockIcon, NotesIcon } from "./icons";
import { MayasPointer } from "./mayas-pointer";
import { ProductBar } from "./product-bar";
import styles from "./demo-window.module.css";

const description =
  "A preview of Specify on the front desk screen of a gym. Maya, a manager, asks out loud for a button that reminds everyone who has not paid. The button appears on a copy of the page, Maya reads the written change and accepts it, and it is sent to the developer.";

/** A browser window with a staging site in it, drawn to scale. */
export function DemoWindow() {
  return (
    <div
      role="img"
      aria-label={description}
      className={`${styles.window} ${frontDeskFont.variable}`}
    >
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.titleBar}>
          <span className={styles.windowButtons} />
          <span className={styles.address}>
            <LockIcon className={styles.lock} />
            staging.gym.example/front-desk
          </span>
        </div>
        <div className={styles.viewport}>
          <FrontDeskPage />
          <div className={styles.productFrame} />
          <ProductBar />
          <div className={styles.notesButton}>
            <NotesIcon />
          </div>
          <AssistantPanel />
          <ChangeSheet />
          <MayasPointer />
        </div>
      </div>
    </div>
  );
}
