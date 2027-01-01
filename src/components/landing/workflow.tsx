import type { ReactNode } from "react";

type Step = { title: string; text: string; drawing: ReactNode };

const steps: Step[] = [
  {
    title: "Stakeholder intent",
    text: "They say it, type it or point at it.",
    drawing: (
      <path d="M8 38v8M20 30v24M32 18v48M44 32v20M56 8v68M68 24v36M80 34v16M92 26v32M104 38v8" />
    ),
  },
  {
    title: "Live visual modification",
    text: "Specify shows the change on a copy of the page.",
    drawing: (
      <>
        <rect x="4" y="6" width="104" height="72" rx="6" />
        <path d="M4 22h104" />
        <rect
          x="70"
          y="34"
          width="26"
          height="32"
          rx="3"
          strokeDasharray="4 4"
        />
        <rect x="16" y="34" width="26" height="32" rx="3" fill="currentColor" />
        <path d="M64 50H49M54 45l-5 5 5 5" />
      </>
    ),
  },
  {
    title: "Stakeholder approval",
    text: "Nothing is sent until they say yes.",
    drawing: (
      <>
        <circle cx="56" cy="42" r="34" />
        <path d="M40 43l11 11 22-24" strokeWidth="2.5" />
      </>
    ),
  },
  {
    title: "Structured specification",
    text: "Specify writes down the before, the after and the exact values.",
    drawing: (
      <>
        <path d="M28 4h42l16 16v60H28zM70 4v16h16" />
        <path d="M40 34h34M40 46h34M40 58h20" />
      </>
    ),
  },
  {
    title: "Developer implementation",
    text: "Your team builds it, with the coding agent it already uses.",
    drawing: (
      <>
        <rect x="4" y="6" width="104" height="72" rx="6" />
        <path d="M20 28l12 11-12 11M42 52h26" />
      </>
    ),
  },
];

const stepLayout =
  "group grid grid-cols-[76px_minmax(0,1fr)] gap-x-4.5 pb-6.5 not-first:border-t not-first:border-on-brand/30 not-first:pt-6.5 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-x-6.5 xl:block xl:pr-5.5 xl:pb-0 xl:not-first:border-t-0 xl:not-first:pt-0";

export function Workflow() {
  return (
    <section id="workflow" className="brand-sheet py-band">
      <div className="page-width">
        <h2 className="text-section">From intent to implementation.</h2>
        <ol className="mt-[clamp(32px,5vw,64px)] grid xl:grid-cols-5">
          {steps.map(({ title, text, drawing }) => (
            <li key={title} className={stepLayout}>
              <svg
                viewBox="0 0 112 84"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="row-[1/4] block w-19 sm:w-28 xl:mb-5.5"
              >
                {drawing}
              </svg>
              <Rail />
              <h3 className="mb-2 text-step text-balance">{title}</h3>
              <p className="max-w-[46ch] text-base leading-[1.45] text-pretty text-on-brand-muted xl:max-w-none">
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The line that joins the steps, with a dot for each and an arrow at the end. */
function Rail() {
  return (
    <div className="relative mb-5.5 hidden border-t border-on-brand/50 group-not-last:-mr-5.5 xl:block">
      <span className="absolute -top-1.5 left-0 size-[11px] rounded-full bg-on-brand" />
      <span className="absolute -top-[5px] right-0 hidden size-[9px] rotate-45 border-t-[1.5px] border-r-[1.5px] border-on-brand group-last:block" />
    </div>
  );
}
