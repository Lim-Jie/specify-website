# Specify website

The landing page for [Specify](https://github.com/Lim-Jie/specify-ai). It is one static page with no build step and no dependencies.

| File                 | What it is                                     |
| -------------------- | ---------------------------------------------- |
| `public/index.html`  | The whole page: text, styles and the demo      |
| `public/favicon.svg` | The browser tab icon                           |
| `dev.mjs`            | Starts the page and the product on a computer  |

## Work on it

```bash
pnpm dev        # the landing page and the Specify product
pnpm dev:site   # the landing page only
```

| Address                 | What it is                  |
| ----------------------- | --------------------------- |
| `http://localhost:3103` | Landing page                |
| `http://localhost:3100` | Dashboard                   |
| `http://localhost:3101` | Demo shop                   |

`pnpm dev` expects Specify in `../specify` and runs its `pnpm dev:all`. If the dashboard already runs, it is left as it is. Set `SPECIFY_DIR` to use another folder, or `SITE_PORT` to use another port. Reload the page after each change.

To add something to the page on your computer only, such as the Specify toolbar, put its HTML in `dev.local.html`. `dev.mjs` adds it to the page as it serves it. Git ignores the file, and it is never published.

## Deploy it

Serve the `public` folder as static files. There is no build command. It deploys on its own, apart from the dashboard and the voice agent.

## Keep it separate

The Specify app is under AGPL-3.0. Do not copy its code into this repository. The setup snippets on the page come from the READMEs of `packages/assistant` and `packages/mcp`, which are under MIT. Update them here when they change there.
