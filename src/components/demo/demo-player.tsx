"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./demo-player.module.css";
import { GroundGlow } from "./ground-glow";

/** Plays by itself, and stands still while it is paused or cannot be seen. */
export function DemoPlayer({ children }: { children: ReactNode }) {
  const player = useRef<HTMLDivElement>(null);
  const [pausedByVisitor, setPausedByVisitor] = useState(false);
  const [inSight, setInSight] = useState(true);

  useEffect(() => {
    if (!player.current) return;
    let onScreen = true;
    const update = () => setInSight(onScreen && !document.hidden);
    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries.at(-1)?.isIntersecting ?? true;
        update();
      },
      // Everything below the upper edge of the screen counts as in sight.
      { rootMargin: "-1px 0px 100% 0px" },
    );
    // The demo can stay on the screen with the next section in front of it.
    observer.observe(
      document.querySelector("[data-covers-demo]") ?? player.current,
    );
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div
      ref={player}
      className={styles.player}
      data-paused={pausedByVisitor || !inSight || undefined}
    >
      <GroundGlow />
      {children}
      <button
        type="button"
        className={styles.pauseButton}
        aria-label={pausedByVisitor ? "Play the preview" : "Pause the preview"}
        onClick={() => setPausedByVisitor(!pausedByVisitor)}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d={pausedByVisitor ? "M5 3l8 5-8 5z" : "M4 3h3v10H4zM9 3h3v10H9z"}
          />
        </svg>
      </button>
    </div>
  );
}
