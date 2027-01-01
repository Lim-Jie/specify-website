import { ButtonLink } from "@/components/ui/button-link";
import { links } from "@/lib/links";

export function Hero() {
  return (
    <div className="page-width grid items-end gap-y-6 pt-hero-above md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-x-16 short:grid-cols-[minmax(0,1fr)_400px] short:gap-x-12">
      <h1 className="text-hero">
        The modern collaborative tool for software development.
      </h1>
      <div>
        <p className="max-w-[46ch] text-lead leading-normal text-pretty text-muted short:text-body">
          Collaboratively visualize and specify changes to existing software
          before implementation.
        </p>
        <div className="mt-6 flex">
          <ButtonLink variant="primary" href={links.login}>
            Start reviewing your site
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
