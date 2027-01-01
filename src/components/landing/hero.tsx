import { ButtonLink } from "@/components/ui/button-link";
import { links } from "@/lib/links";
import { headlineGrid } from "./headline-grid";

export function Hero() {
  return (
    <div
      className={`page-width items-end gap-y-5 pt-1 pb-5 tall:pt-6 tall:pb-9 ${headlineGrid}`}
    >
      <h1 className="text-hero">
        The modern collaborative tool for software development.
      </h1>
      <div>
        <p className="max-w-[46ch] text-base leading-normal text-pretty text-muted lg:text-body">
          Collaboratively visualize and specify changes to existing software
          before implementation.
        </p>
        <div className="mt-3.5 flex">
          <ButtonLink variant="primary" href={links.login}>
            Start reviewing your site
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
