const { spawn } = require("node:child_process");
const path = require("node:path");

const cypressBinary = path.join(__dirname, "..", "node_modules", ".bin", "cypress");
const args = process.argv.slice(2);

const child = spawn(cypressBinary, args, {
  stdio: "inherit",
  env: {
    ...process.env,
    ELECTRON_RUN_AS_NODE: undefined,
  },
});

child.on("exit", (code) => {
  process.exit(code ?? 1);
});

child.on("error", (error) => {
  console.error(error);
  process.exit(1);
});
