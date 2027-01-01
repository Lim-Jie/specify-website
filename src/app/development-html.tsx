import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Puts dev.local.html, a file that Git ignores, into the page. Its scripts run
 * because the browser reads them as part of the first HTML.
 */
export async function DevelopmentHtml() {
  const file = join(process.cwd(), "dev.local.html");
  const html = await readFile(file, "utf8").catch(() => undefined);
  if (!html) return null;
  return (
    <div
      hidden
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
