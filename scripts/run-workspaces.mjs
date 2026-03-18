import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const [, , scriptName, ...workspaceDirs] = process.argv;

if (!scriptName || workspaceDirs.length === 0) {
  console.error("Usage: node scripts/run-workspaces.mjs <script> <workspace...>");
  process.exit(1);
}

const command = process.platform === "win32" ? "npm.cmd" : "npm";

for (const workspaceDir of workspaceDirs) {
  await new Promise((resolve, reject) => {
    const child = spawn(command, ["run", scriptName], {
      cwd: path.join(rootDir, workspaceDir),
      stdio: "inherit",
      env: process.env
    });

    child.on("exit", (code) => {
      if (code && code !== 0) {
        reject(new Error(`${workspaceDir}: script ${scriptName} failed with code ${code}`));
        return;
      }

      resolve();
    });

    child.on("error", reject);
  });
}
