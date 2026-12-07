import { spawn } from "node:child_process";
import net from "node:net";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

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

describe("Rotas da aplicação", () => {
  let serverProcess;
  let baseUrl;

  beforeAll(async () => {
    const port = await getAvailablePort();
    baseUrl = `http://127.0.0.1:${port}`;

    const nextBin = path.resolve(
      process.cwd(),
      "node_modules/next/dist/bin/next",
    );
    let stderr = "";

    serverProcess = spawn(
      process.execPath,
      [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
      {
        stdio: ["ignore", "ignore", "pipe"],
      },
    );

    serverProcess.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    try {
      await waitForServer(baseUrl, serverProcess, () => stderr);
    } catch (error) {
      await stopServer(serverProcess);
      throw error;
    }
  }, 35_000);

  afterAll(async () => {
    await stopServer(serverProcess);
  });

  test('GET / retorna 200 e mostra "Em Construção"', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });

  test("GET em endereço inexistente retorna 404", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
