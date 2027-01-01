import styles from "./change-sheet.module.css";
import { change } from "./data/change";
import { CloseIcon } from "./icons";
import { follow } from "./motion/motion";
import { PageThumbnail } from "./page-thumbnail";

/** The whole change, which comes in from the right over the page. */
export function ChangeSheet() {
  return (
    <>
      <div className={styles.backdrop} {...follow("backdrop")} />
      <div className={styles.sheet} {...follow("sheet")}>
        <div className={styles.header}>
          <b className={styles.title} {...follow("acceptTitle")}>
            Accept this change?
          </b>
          <b className={styles.laterTitle} {...follow("sendingTitle")}>
            Sending
          </b>
          <b className={styles.laterTitle} {...follow("sentTitle")}>
            Accepted and sent
          </b>
          <CloseIcon size={18} className={styles.closeIcon} />
        </div>
        <div className={styles.comparison}>
          <div className={styles.side}>
            <p className={styles.sideName}>Before</p>
            <div className={styles.picture}>
              <PageThumbnail />
            </div>
            {change.before.text}
            <ChangedValues values={change.before.values} />
          </div>
          <div className={styles.side}>
            <p className={styles.sideName}>After</p>
            <div className={styles.picture}>
              <PageThumbnail withNewButton />
            </div>
            <p className={styles.changeTitle}>{change.title}</p>
            {change.after.text}
            <ChangedValues values={change.after.values} />
          </div>
        </div>
        <div className={styles.footer} {...follow("sheetFooter")}>
          <span className={styles.discard} {...follow("discardButton")}>
            Discard
          </span>
          <span className={styles.accept} {...follow("acceptButton")}>
            Accept
          </span>
          <span className={styles.acceptShade} {...follow("acceptShade")} />
        </div>
      </div>
    </>
  );
}

type ChangedValuesProps = { values: { name: string; value: string }[] };

function ChangedValues({ values }: ChangedValuesProps) {
  return (
    <ul className={styles.values}>
      {values.map(({ name, value }) => (
        <li key={name} className={styles.changedValue}>
          {name} <span className={styles.value}>{value}</span>
        </li>
      ))}
    </ul>
  );
}
