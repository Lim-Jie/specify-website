import { Logo } from "@/components/ui/logo";
import { links } from "@/lib/links";
import { GitHubButton } from "./github-button";

const quietLink = "py-2.5 whitespace-nowrap text-muted hover:text-ink";

export function NavigationBar() {
  return (
    <div className="page-width">
      <nav
        aria-label="Main"
        className="flex h-18 items-center gap-3 text-base *:min-w-0 xs:gap-4 md:gap-7"
      >
        <a
          href="#top"
          className="mr-auto flex items-center gap-2.5 py-2 text-wordmark font-bold tracking-[-0.02em]"
        >
          <Logo />
          Specify
        </a>
        <a href="#why" className={`max-md:hidden ${quietLink}`}>
          Why Specify
        </a>
        <a href="#questions" className={`max-md:hidden ${quietLink}`}>
          FAQ
        </a>
        <a href={links.login} className={quietLink}>
          Sign in
        </a>
        <GitHubButton />
      </nav>
    </div>
  );
}
