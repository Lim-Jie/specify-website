const REPOSITORY = "https://github.com/Lim-Jie/specify-ai";

export const links = {
  /** Leads to the product, see next.config.ts. */
  login: "/login",
  repository: REPOSITORY,
  docs: `${REPOSITORY}#readme`,
  license: `${REPOSITORY}/blob/main/LICENSE`,
  npm: "https://www.npmjs.com/package/specify-ai",
} as const;
