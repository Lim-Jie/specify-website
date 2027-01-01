import { Demo } from "@/components/demo/demo";
import { headlineGrid } from "./headline-grid";

export function DemoSection() {
  return (
    <section id="demo" className="page-width pb-5">
      <div className={`mb-3 items-baseline gap-y-1 tall:mb-5 ${headlineGrid}`}>
        <h2 className="text-demo">Speak to your software.</h2>
        {/* It fits on one line from 386px. The fallback font would break it there. */}
        <p className="text-small leading-normal text-pretty text-muted min-[386px]:whitespace-nowrap lg:text-body">
          Describe a change. See it happen. Refine it together.
        </p>
      </div>
      <Demo />
    </section>
  );
}
