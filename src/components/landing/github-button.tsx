import { ButtonLink } from "@/components/ui/button-link";
import { formatStarCount, getStarCount } from "@/lib/github-stars";
import { links } from "@/lib/links";

export async function GitHubButton() {
  const stars = await getStarCount();
  const label =
    stars === undefined
      ? "GitHub"
      : `GitHub, ${stars} ${stars === 1 ? "star" : "stars"}`;

  return (
    <ButtonLink variant="outline" href={links.repository} aria-label={label}>
      <GitHubMark />
      <span className="ml-2 max-xs:hidden">GitHub</span>
      {stars !== undefined && (
        <span className="ml-2.5 flex h-4 w-[62px] shrink-0 items-center justify-center gap-1.5 border-l border-line pl-3 xs:ml-3">
          <Star />
          <span className="tabular-nums">{formatStarCount(stars)}</span>
        </span>
      )}
    </ButtonLink>
  );
}

function GitHubMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

function Star() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="m12 2.8 2.8 5.9 6.4.9-4.6 4.6 1.1 6.4L12 17.5l-5.7 3.1 1.1-6.4L2.8 9.6l6.4-.9z" />
    </svg>
  );
}
