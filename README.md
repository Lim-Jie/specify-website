# Specify website

The landing page for [Specify](https://github.com/Lim-Jie/specify-ai), the modern collaborative tool for software development. It is one page, built with Next.js, TypeScript and Tailwind CSS. The demo on it is drawn in HTML and CSS, so it needs no video and no pictures.

## Run it

You need Node.js 22 or newer and pnpm.

```bash
pnpm install
pnpm dev        # the landing page and the Specify product
pnpm dev:site   # the landing page only
```

| Address                 | What it is   |
| ----------------------- | ------------ |
| `http://localhost:3103` | Landing page |
| `http://localhost:3100` | Dashboard    |
| `http://localhost:3101` | Demo shop    |

`pnpm dev` expects Specify in `../specify` and runs its `pnpm dev:all`. If the dashboard already runs, it is left as it is. Ctrl+C stops what it started.

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `pnpm build`        | Builds the site for production        |
| `pnpm start`        | Serves the build                      |
| `pnpm lint`         | Runs ESLint with the Next.js rules    |
| `pnpm format`       | Formats the code with Prettier        |
| `pnpm format:check` | Checks the format without changing it |
| `pnpm typecheck`    | Checks the types                      |

To add something to every page on your computer only, such as the Specify toolbar, put its HTML in `dev.local.html` in this folder. Git ignores the file, and a production build never reads it.

## Structure

| Folder                       | What is in it                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `src/app`                    | The page, its layout, fonts, colours and type sizes, icon, robots and sitemap |
| `src/components/landing`     | One component for each section of the page                                    |
| `src/components/demo`        | The demo: the window, the page in it, the panel, the sheet and the pointer    |
| `src/components/demo/data`   | What the demo shows and says                                                  |
| `src/components/demo/motion` | When everything in the demo happens                                           |
| `src/content`                | The setup snippets                                                            |
| `src/lib`                    | The star count, the links and the address of the site                         |
| `dev.mjs`                    | Starts the page and the product on a computer                                 |

To make a step of the demo longer, change its number in `src/components/demo/motion/timeline.ts`. Every later step moves with it.

The setup snippets come from the READMEs of `packages/assistant` and `packages/mcp` in the product. Update them here when they change there.

## Environment variables

| Variable       | When            | What it is                                                                       |
| -------------- | --------------- | -------------------------------------------------------------------------------- |
| `PRODUCT_URL`  | Build           | The address of the product. `/login` leads to the `/login` there.                |
| `SITE_URL`     | Build           | The public address of this site, for the metadata, `robots.txt` and the sitemap. |
| `SITE_PORT`    | `pnpm dev` only | The port of the landing page, 3103 by default.                                   |
| `SPECIFY_DIR`  | `pnpm dev` only | The folder of the product, `../specify` by default.                              |
| `SPECIFY_PORT` | `pnpm dev` only | The port at which the product is looked for, 3100 by default.                    |

In development `PRODUCT_URL` is `http://localhost:3100` by default. A production build without it prints a warning, and `/login` then leads nowhere. Copy `.env.example` to `.env.local` to set the first two on your computer.

## Deploy it

Any host that runs Next.js will do. Set `SITE_URL` and `PRODUCT_URL`, build with `pnpm build` and serve with `pnpm start`. Both values are read while building, so build again after a change. The page is static and is made again once an hour for the number of GitHub stars. It deploys on its own, apart from the dashboard and the voice agent.

## Licence

The code is under the [GNU Affero General Public License](LICENSE), version 3 or later, the same terms as the Specify app. Code may move between the two repositories under these terms. The packages `assistant`, `mcp` and `widget` of the app are under MIT; keep their notice with anything copied from them.

The demo uses a small cut of Inter, under the [SIL Open Font License](src/components/demo/front-desk.LICENSE.txt). The fonts of the page, Hanken Grotesk and JetBrains Mono, come from npm under the same licence.
