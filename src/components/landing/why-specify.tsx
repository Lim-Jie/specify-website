import type { ComponentType } from "react";
import {
  ClearSpecificationDrawing,
  ContributorsDrawing,
  ProposalDrawing,
  RealSoftwareDrawing,
} from "./why-drawings";

type Reason = { title: string; text: string; Drawing: ComponentType };

const reasons: Reason[] = [
  {
    title: "Don’t just comment.",
    text: "Make visual proposals directly on the application.",
    Drawing: ProposalDrawing,
  },
  {
    title: "No separate mockups.",
    text: "Work on the actual software, not a replica.",
    Drawing: RealSoftwareDrawing,
  },
  {
    title: "Everyone can contribute.",
    text: "Designed for clients, designers and project managers. No coding required.",
    Drawing: ContributorsDrawing,
  },
  {
    title: "Give developers clarity.",
    text: "Deliver structured, visually validated requirements to existing coding agents through MCP.",
    Drawing: ClearSpecificationDrawing,
  },
];

export function WhySpecify() {
  return (
    <>
      {/* Links lead here: the section itself moves while it is held in place. */}
      <div id="why" data-covers-demo />
      <section className="stays-behind bg-canvas fits:shadow-[inset_0_1px_0_var(--color-line)]">
        <div className="page-width py-band fits:flex fits:h-[min(100svh,1240px)] fits:flex-col fits:py-[clamp(40px,7svh,88px)]">
          <h2 className="mb-[clamp(28px,4vw,48px)] text-section fits:mb-[clamp(24px,4svh,44px)]">
            A better way to build together.
          </h2>
          <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 fits:min-h-0 fits:flex-1 fits:grid-rows-[repeat(2,minmax(0,1fr))]">
            {reasons.map(({ title, text, Drawing }) => (
              <li key={title} className="flex min-h-0 flex-col bg-canvas">
                <Drawing />
                <div className="px-5 pt-3.5 pb-7.5 md:px-7 fits:pt-2 fits:pb-[clamp(18px,3svh,30px)]">
                  <h3 className="mb-1.5 text-feature">{title}</h3>
                  <p className="max-w-[44ch] text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
