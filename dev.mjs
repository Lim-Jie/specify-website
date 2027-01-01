// Runs the landing page on 3103 and, beside it, the Specify product from its
// own folder. Specify never refers to this repository, so its public copy
// starts only what it contains.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { createConnection } from "node:net";
import { join, resolve } from "node:path";

const ROOT = import.meta.dirname;
const SITE_PORT = Number(process.env.SITE_PORT ?? 3103);
const SITE_URL = `http://localhost:${SITE_PORT}`;
const SPECIFY_DIR = resolve(ROOT, process.env.SPECIFY_DIR ?? "../specify");
const PRODUCT_PORT = Number(process.env.SPECIFY_PORT ?? 3100);
const PRODUCT_URL = `http://localhost:${PRODUCT_PORT}`;
const PRODUCT_SCRIPT = "scripts/dev-all.mjs";

const children = new Set();
let stopping = false;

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

function stopAll(signal) {
  for (const child of children) child.kill(signal);
}

// When one of the two ends by itself, the other ends with it.
function start(name, script, args, options) {
  const child = spawn(process.execPath, [script, ...args], {
    stdio: "inherit",
    ...options,
  });
  children.add(child);
  child.on("exit", (code) => {
    children.delete(child);
    if (code) process.exitCode = code;
    if (children.size > 0 && !stopping) {
      console.log(`${name} stopped.`);
      stopAll("SIGTERM");
    }
  });
}

function startSite() {
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const env = { ...process.env };
  if (process.env.SPECIFY_PORT) env.PRODUCT_URL ??= PRODUCT_URL;
  // 127.0.0.1 is this computer only, not the network.
  const args = ["dev", ROOT, "-p", String(SITE_PORT), "-H", "127.0.0.1"];
  start("The landing page", next, args, { cwd: ROOT, env });
}

// Ctrl+C reaches both by itself. Wait for them to close their servers.
process.on("SIGINT", () => {
  stopping = true;
});
for (const signal of ["SIGTERM", "SIGHUP"]) {
  process.on(signal, () => {
    stopping = true;
    stopAll(signal);
  });
}

if (await answersOn(SITE_PORT)) {
  console.log(
    `Port ${SITE_PORT} is in use. The landing page may already be running.`,
  );
} else {
  startSite();
}
console.log(`Landing page   ${SITE_URL}`);

if (!process.argv.includes("--site-only")) {
  if (await answersOn(PRODUCT_PORT)) {
    console.log(
      `Dashboard      ${PRODUCT_URL} (already running, left as it is)`,
    );
  } else if (existsSync(join(SPECIFY_DIR, PRODUCT_SCRIPT))) {
    start("The product", PRODUCT_SCRIPT, [], { cwd: SPECIFY_DIR });
  } else {
    console.log(
      `Specify is not in ${SPECIFY_DIR}, so only the landing page runs.`,
    );
  }
}
