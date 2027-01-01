import { ButtonLink } from "@/components/ui/button-link";
import { links } from "@/lib/links";

const footerLinks = [
  { label: "Read the docs", href: links.docs },
  { label: "npm", href: links.npm },
  { label: "License", href: links.license },
];

export function Closing() {
  return (
    <div className="brand-sheet">
      <div className="page-width pt-[clamp(72px,10vw,136px)]">
        <h2 className="text-closing">
          Specify, the source of truth between builders and stakeholders.
        </h2>
        <p className="mt-5.5 mb-7.5 max-w-[46ch] text-lead leading-normal text-pretty text-on-brand-muted">
          One shared understanding of what needs to be built, before it gets
          built.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <ButtonLink variant="onBrand" href={links.repository}>
            View on GitHub
          </ButtonLink>
          <ButtonLink variant="onBrandOutline" href={links.login}>
            Start reviewing your site
          </ButtonLink>
        </div>
        <footer className="mt-[clamp(56px,8vw,104px)] flex flex-wrap items-center gap-x-6.5 gap-y-1.5 border-t border-on-brand/30 pt-5 pb-7 text-small text-on-brand-muted">
          <span className="mr-auto max-sm:basis-full">
            Specify is open source.
          </span>
          {footerLinks.map(({ label, href }) => (
            <a key={label} href={href} className="py-2.5 underline">
              {label}
            </a>
          ))}
        </footer>
      </div>
    </div>
  );
}
