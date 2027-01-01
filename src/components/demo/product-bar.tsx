import { CloseIcon } from "./icons";
import { follow } from "./motion/motion";
import styles from "./product-bar.module.css";

/** The black bar that says what the assistant is doing with the page. */
export function ProductBar() {
  return (
    <div className={styles.bar}>
      <b className={styles.title}>AI view</b>
      <span className={styles.passingStatus} {...follow("noChanges")}>
        No new changes
      </span>
      <span className={styles.passingStatus} {...follow("developerPresent")}>
        Making a change.
        <span className={styles.advice}> You can leave once it is done.</span>
      </span>
      <span className={styles.status} {...follow("oneChange")}>
        1 change
      </span>
      <span className={styles.exit} {...follow("consultantPresent")}>
        <CloseIcon size={14} className={styles.exitIcon} />
        Exit
      </span>
    </div>
  );
}
