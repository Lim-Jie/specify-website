const REPOSITORY_API = "https://api.github.com/repos/Lim-Jie/specify-ai";
const ONE_HOUR = 3600;

/** The stars of the public repository, or undefined when GitHub does not answer. */
export async function getStarCount(): Promise<number | undefined> {
  try {
    const response = await fetch(REPOSITORY_API, {
      next: { revalidate: ONE_HOUR },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return undefined;
    const { stargazers_count: count } = await response.json();
    return Number.isInteger(count) ? count : undefined;
  } catch {
    return undefined;
  }
}

/** 950, 1.2k, 12k. */
export function formatStarCount(count: number): string {
  if (count < 1000) return String(count);
  const thousands = count / 1000;
  return count < 9950
    ? `${thousands.toFixed(1).replace(".0", "")}k`
    : `${Math.round(thousands)}k`;
}
