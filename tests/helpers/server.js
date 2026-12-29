import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { parseEnv } from "node:util";

function loadDevelopmentEnv() {
  const envPath = path.resolve(process.cwd(), ".env.development");

  if (!fs.existsSync(envPath)) {
    return {};
  }

  return parseEnv(fs.readFileSync(envPath, "utf8"));
}

function getAvailablePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, child, getStderr, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(
        `Servidor Next.js encerrou prematuramente (código ${child.exitCode}): ${getStderr()}`,
      );
    }

    try {
      await fetch(`${url}/__healthcheck`);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  throw new Error(`Tempo limite excedido aguardando o servidor em ${url}`);
}

async function stopServer(child) {
  if (!child || child.exitCode !== null) {
    return;
  }

  await new Promise((resolve) => {
    const forceKillTimer = setTimeout(() => {
      child.kill("SIGKILL");
    }, 5_000);

    child.once("exit", () => {
      clearTimeout(forceKillTimer);
      resolve();
    });

    child.kill("SIGTERM");
  });
}

export async function startTestServer() {
  const port = await getAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = path.resolve(
    process.cwd(),
    "node_modules/next/dist/bin/next",
  );
  let stderr = "";

  const child = spawn(
    process.execPath,
    [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      env: {
        ...loadDevelopmentEnv(),
        ...process.env,
      },
      stdio: ["ignore", "ignore", "pipe"],
    },
  );

  child.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  try {
    await waitForServer(baseUrl, child, () => stderr);
  } catch (error) {
    await stopServer(child);
    throw error;
  }

  return {
    baseUrl,
    stop: () => stopServer(child),
  };
}
