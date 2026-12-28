import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const exampleDir = path.join(root, "examples", "go-routes");
const appDir = path.join(root, "src", "app");
const stagedDir = path.join(appDir, "api", "go");

function clean() {
  fs.rmSync(stagedDir, { recursive: true, force: true });
}

function copyGoFiles(from, to) {
  if (!fs.existsSync(from)) return;
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) {
      copyGoFiles(source, target);
    } else {
      fs.mkdirSync(to, { recursive: true });
      fs.copyFileSync(source, target);
    }
  }
}

const [command, ...args] = process.argv.slice(2);

if (command === "--clean") {
  clean();
  process.exit(0);
}

if (!command) {
  console.error("Usage: node scripts/with-go-routes.mjs <command> [args...]");
  process.exit(1);
}

clean();
copyGoFiles(path.join(exampleDir, "api"), path.join(appDir, "api"));

const child = spawn(command, args, {
  stdio: "inherit",
  env: { ...process.env, NEXT_ENABLE_GO_ROUTES: "1" },
  shell: process.platform === "win32",
});

child.on("error", (error) => {
  clean();
  console.error(error.message);
  process.exit(1);
});

let exited = false;
function finish(code, signal) {
  if (exited) return;
  exited = true;
  clean();
  process.exit(code ?? (signal ? 1 : 0));
}

child.on("exit", finish);
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => child.kill(signal));
}
