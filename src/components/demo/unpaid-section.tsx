import { buttonLabel, outlineLabel, section } from "./data/change";
import { unpaidMembers } from "./data/front-desk";
import { FlagIcon, InfoIcon } from "./icons";
import { follow } from "./motion/motion";
import styles from "./unpaid-section.module.css";

/** The section that gets the new button. */
export function UnpaidSection() {
  return (
    <div className={styles.section}>
      <p className={styles.title}>
        {section.title}
        <InfoIcon className={styles.infoIcon} />
      </p>
      <p className={styles.since}>
        {section.since}
        <span className={styles.count}> · {section.count}</span>
      </p>
      <UnpaidTable />
      <div className={styles.outline} {...follow("outline")}>
        <span className={styles.outlineLabel}>{outlineLabel}</span>
        <span className={styles.outlineSwitch} />
      </div>
      <span className={styles.newButton} {...follow("newButton")}>
        {buttonLabel}
      </span>
      <FlagIcon className={styles.flag} {...follow("flag")} />
    </div>
  );
}

function UnpaidTable() {
  return (
    <>
      <div className={styles.headings}>
        <span>Member</span>
        <span className={styles.number}>Due amount</span>
        <span className={styles.number}>Overdue</span>
        <span className={styles.statusCell}>Status</span>
        <span className={styles.phone}>Phone</span>
      </div>
      {unpaidMembers.map((member) => (
        <div key={member.code} className={styles.member}>
          <span className={styles.nameCell}>
            <span className={styles.name}>{member.name}</span>
            <span className={styles.code}>{member.code}</span>
          </span>
          <span className={styles.number}>
            {member.due}
            <span className={styles.month}>{member.month}</span>
          </span>
          <span
            className={`${styles.number} ${member.dueToday ? styles.dueToday : ""}`}
          >
            {member.overdue}
          </span>
          <span className={styles.statusCell}>
            <span className={styles.status}>{member.status}</span>
          </span>
          <span className={styles.phone}>{member.phone}</span>
        </div>
      ))}
    </>
  );
}
