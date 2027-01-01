import { PointerIcon } from "./icons";
import { follow } from "./motion/motion";
import styles from "./mayas-pointer.module.css";

/** Two elements carry the two directions, so that the pointer moves in a curve. */
export function MayasPointer() {
  return (
    <div className={styles.place} {...follow("pointer")}>
      <div {...follow("pointerAcross")}>
        <div {...follow("pointerDown")}>
          <PointerIcon
            width="20"
            height="24"
            fill="#111"
            strokeWidth="1.4"
            className={styles.pointer}
            {...follow("pointerPress")}
          />
        </div>
      </div>
    </div>
  );
}
