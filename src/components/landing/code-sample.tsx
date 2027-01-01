"use client";

import { useRef, useState, type ReactNode } from "react";

type Sample = { id: string; label: string; code: ReactNode };
type CopyState = "idle" | "copied" | "failed";

const copyLabels: Record<CopyState, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed",
};

const barButton =
  "min-h-11 rounded-md px-[11px] text-small font-medium whitespace-nowrap focus-visible:-outline-offset-3";

export function CodeSample({ samples }: { samples: Sample[] }) {
  const [openId, setOpenId] = useState(samples[0]?.id);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const openCode = useRef<HTMLPreElement>(null);
  const resetTimer = useRef<number>(undefined);

  async function copy() {
    let result: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(openCode.current?.textContent ?? "");
    } catch {
      result = "failed";
    }
    setCopyState(result);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), 1600);
  }

  return (
    <div className="overflow-hidden rounded-[10px] bg-code text-code-text [--focus-ring:#fff]">
      <div className="flex flex-wrap items-center gap-0.5 bg-code-bar px-2 py-1.5 sm:flex-nowrap">
        <div
          role="group"
          aria-label="Setup"
          className="flex min-w-0 overflow-x-auto"
        >
          {samples.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === openId}
              onClick={() => setOpenId(id)}
              className={`${barButton} text-code-muted aria-pressed:bg-code-tab aria-pressed:text-white`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          className={`${barButton} ml-auto text-white`}
        >
          {copyLabels[copyState]}
        </button>
      </div>
      {/* On top of each other, so the page keeps its height when one is opened. */}
      <div className="grid">
        {samples.map(({ id, code }) => (
          <pre
            key={id}
            ref={id === openId ? openCode : undefined}
            tabIndex={0}
            className={`col-start-1 row-start-1 min-w-0 overflow-x-auto p-4 font-mono text-[13px] leading-[1.7] tab-2 focus-visible:-outline-offset-3 sm:p-5 sm:text-[14px] ${id === openId ? "" : "invisible"}`}
          >
            {code}
          </pre>
        ))}
      </div>
    </div>
  );
}
