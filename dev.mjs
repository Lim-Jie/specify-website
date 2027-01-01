// Runs the landing page on 3103 and, beside it, the Specify product from its
// own folder. Specify never refers to this repository, so its public copy
// starts only what it contains.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createConnection } from "node:net";
import { extname, join, resolve, sep } from "node:path";

// Change these two to move the landing page or to use another copy of Specify.
const SITE_PORT = Number(process.env.SITE_PORT ?? 3103);
const SPECIFY_DIR = resolve(
  import.meta.dirname,
  process.env.SPECIFY_DIR ?? "../specify",
);

const PUBLIC_DIR = join(import.meta.dirname, "public");
// Kept out of git. What it holds goes into the page here, never in public/.
const LOCAL_HEAD = join(import.meta.dirname, "dev.local.html");
const SITE_URL = `http://localhost:${SITE_PORT}`;
const PRODUCT_PORT = Number(process.env.SPECIFY_PORT ?? 3100);
const PRODUCT_URL = `http://localhost:${PRODUCT_PORT}`;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
};

function answersOn(port) {
  return new Promise((done) => {
    const socket = createConnection({ host: "localhost", port });
    const finish = (answer) => {
      socket.destroy();
      done(answer);
    };
    socket.once("connect", () => finish(true));
    socket.once("error", () => finish(false));
  });
}

async function readPage(file) {
  const body = await readFile(file);
  if (extname(file) !== ".html" || !existsSync(LOCAL_HEAD)) return body;
  const head = await readFile(LOCAL_HEAD, "utf8");
  return body.toString().replace("</head>", () => `${head}</head>`);
}

async function serve(request, response) {
  try {
    const path = decodeURIComponent(new URL(request.url, SITE_URL).pathname);
    const file = resolve(
      join(PUBLIC_DIR, path.endsWith("/") ? `${path}index.html` : path),
    );
    if (!file.startsWith(PUBLIC_DIR + sep)) throw new Error("Outside public/");
    const body = await readPage(file);
    response.writeHead(200, {
      "content-type": TYPES[extname(file)] ?? "application/octet-stream",
      "cache-control": "no-store",
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain" });
    response.end("Not found");
  }
}

function startSite() {
  return new Promise((done, fail) => {
    const server = createServer(serve);
    server.once("error", fail);
    // This computer only, not the network.
    server.listen(SITE_PORT, "127.0.0.1", done);
  });
}

function startProduct() {
  const child = spawn(process.execPath, ["scripts/dev-all.mjs"], {
    cwd: SPECIFY_DIR,
    stdio: "inherit",
  });
  // Ctrl+C reaches the product by itself. Wait for it to close its servers.
  process.on("SIGINT", () => undefined);
  for (const signal of ["SIGTERM", "SIGHUP"]) {
    process.on(signal, () => child.kill(signal));
  }
  child.on("exit", (code) => {
    console.log("The landing page stopped too.");
    process.exit(code ?? 0);
  });
}

if (await answersOn(SITE_PORT)) {
  console.log(`Port ${SITE_PORT} is in use. The landing page may already be running.`);
} else {
  await startSite();
}
console.log(`Landing page   ${SITE_URL}`);

if (!process.argv.includes("--site-only")) {
  if (await answersOn(PRODUCT_PORT)) {
    console.log(`Dashboard      ${PRODUCT_URL} (already running, left as it is)`);
  } else if (existsSync(join(SPECIFY_DIR, "scripts/dev-all.mjs"))) {
    startProduct();
  } else {
    console.log(`Specify is not in ${SPECIFY_DIR}, so only the landing page runs.`);
  }
}
