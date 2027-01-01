/** The public address of this site, or undefined when SITE_URL is not set. */
export const siteUrl = process.env.SITE_URL
  ? new URL(process.env.SITE_URL)
  : undefined;
