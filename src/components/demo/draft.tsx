import { change } from "./data/change";
import styles from "./draft.module.css";
import { follow } from "./motion/motion";
import { PageThumbnail } from "./page-thumbnail";

/** The written change at the top of the panel, which waits for an answer. */
export function Draft() {
  return (
    <div className={styles.draft} {...follow("draft")}>
      <div className={styles.hover} {...follow("draftHover")} />
      <div className={styles.picture}>
        <PageThumbnail withNewButton />
      </div>
      <p className={styles.title}>
        {change.title}
        <span className={styles.link}>See the whole change</span>
      </p>
      <span className={styles.discard}>Discard</span>
      <span className={styles.accept}>Accept</span>
    </div>
  );
}
