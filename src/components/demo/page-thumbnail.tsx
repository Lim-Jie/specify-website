import { buttonLabel, section } from "./data/change";
import styles from "./page-thumbnail.module.css";

/** The front desk page in small: blurred, except for the changed section. */
export function PageThumbnail({ withNewButton }: { withNewButton?: boolean }) {
  return (
    <div className={styles.page}>
      <div className={styles.blurredPage} />
      <div className={styles.section}>
        <b className={styles.title}>{section.title}</b>
        {section.since} · {section.count}
        {withNewButton && (
          <span className={styles.newButton}>{buttonLabel}</span>
        )}
      </div>
    </div>
  );
}
