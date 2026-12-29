import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { startTestServer } from "../../helpers/server.js";

describe("GET /api/v1/status", () => {
  let server;

  beforeAll(async () => {
    server = await startTestServer();
  }, 35_000);

  afterAll(async () => {
    await server?.stop();
  });

  test("retorna data/hora atual e métricas reais do banco de dados", async () => {
    const beforeRequest = Date.now();
    const response = await fetch(`${server.baseUrl}/api/v1/status`);
    const afterRequest = Date.now();

    expect(response.status).toBe(200);

    const body = await response.json();

    const parsedUpdatedAt = new Date(body.updated_at);
    expect(parsedUpdatedAt.toISOString()).toBe(body.updated_at);
    expect(parsedUpdatedAt.getTime()).toBeGreaterThanOrEqual(
      beforeRequest - 1_000,
    );
    expect(parsedUpdatedAt.getTime()).toBeLessThanOrEqual(afterRequest + 1_000);

    expect(body.dependencies.database.version).toBe("19.0");
    expect(body.dependencies.database.max_connections).toBe(100);
    expect(body.dependencies.database.opened_connections).toBe(1);
  });

  test("teste proposital sem expect para validar ESLint", async () => {
    await fetch(`${server.baseUrl}/api/v1/status`);
  });
});
