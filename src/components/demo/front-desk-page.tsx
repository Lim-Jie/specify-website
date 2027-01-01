import { registrations, shortcuts } from "./data/front-desk";
import styles from "./front-desk-page.module.css";
import { InfoIcon, PointerIcon } from "./icons";
import { follow } from "./motion/motion";
import { UnpaidSection } from "./unpaid-section";

/** The screen of the staff app that Maya speaks about. */
export function FrontDeskPage() {
  return (
    <div className={styles.page} {...follow("pageScroll")}>
      <p className={styles.title}>Front desk</p>
      <div className={styles.actions}>
        <span className={styles.action}>New customer</span>
        <span className={styles.action}>Sell a pass</span>
      </div>
      <div className={styles.shortcuts}>
        {shortcuts.map(({ title, text, Icon }) => (
          <div key={title} className={styles.shortcut}>
            <Icon className={styles.shortcutIcon} />
            <b className={styles.shortcutTitle}>{title}</b>
            {text}
          </div>
        ))}
      </div>
      <UnpaidSection />
      <Registrations />
      <PointerIcon
        width="24"
        height="29"
        fill="#2b7bb5"
        strokeWidth="1.5"
        className={styles.developerPointer}
        {...follow("developerPointer")}
      />
    </div>
  );
}

function Registrations() {
  const { title, period, count, unit, axisTop } = registrations;
  return (
    <div className={styles.registrations}>
      <p className={styles.registrationsTitle}>
        {title}
        <InfoIcon className={styles.infoIcon} />
      </p>
      <p className={styles.period}>{period}</p>
      <p className={styles.total}>
        <b className={styles.count}>{count}</b>
        {unit}
      </p>
      <div className={styles.chart}>
        <span className={styles.axisLabel}>{axisTop}</span>
      </div>
    </div>
  );
}
