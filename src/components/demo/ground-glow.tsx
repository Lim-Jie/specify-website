import styles from "./ground-glow.module.css";

/** Orange light on the ground the window stands on. It fades on the way up. */
export function GroundGlow() {
  return <div className={styles.glow} aria-hidden="true" />;
}
