import { Demo } from "@/components/demo/demo";
import { headlineGrid } from "./headline-grid";

export function DemoSection() {
  return (
    <section id="demo" className="page-width pb-5">
      <div className={`mb-3 items-baseline gap-y-1 tall:mb-5 ${headlineGrid}`}>
        <h2 className="text-demo">Speak to your software.</h2>
        <p className="text-small leading-normal text-pretty text-muted lg:text-body">
          Describe a change. See it happen. Refine it together.
        </p>
      </div>
      <Demo />
    </section>
  );
}
