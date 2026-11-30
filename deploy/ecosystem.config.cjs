// PM2 process definition: keeps the app running, restarts it if it crashes,
// and (after `pm2 startup` in setup-server.sh) starts it again after a reboot.
const path = require("path");

const base = path.resolve(__dirname, "..", ".."); // folder that holds app/, releases/, current
const envFile = process.env.APP_ENV_FILE || path.join(base, ".env.production");

// Read the settings file here and hand the values to PM2 explicitly. PM2 otherwise keeps the
// environment it had when it first started, and those stale values would win over the file
// (Node's --env-file never overrides a variable that is already set).
function readEnvFile(file) {
  const out = {};
  let text = "";
  try {
    text = require("fs").readFileSync(file, "utf8");
  } catch {
    return out;
  }
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    out[m[1]] = value;
  }
  return out;
}

module.exports = {
  apps: [
    {
      name: "a2000",
      cwd: path.join(base, "current"),
      script: "server.js",
      node_args: `--env-file=${envFile}`,
      env: {
        ...readEnvFile(envFile),
        NODE_ENV: "production",
        PORT: "3000",
        HOSTNAME: "127.0.0.1", // only reachable through Nginx
      },
      exec_mode: "fork",
      instances: 1,
      max_memory_restart: "700M",
      time: true,
    },
  ],
};
