import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";
import { startTestServer } from "./helpers/server.js";

describe("Rotas da aplicação", () => {
  let server;

  beforeAll(async () => {
    server = await startTestServer();
  }, 35_000);

  afterAll(async () => {
    await server?.stop();
  });

  test('GET / retorna 200 e mostra "Em Construção"', async () => {
    const response = await fetch(`${server.baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });

  test("GET em endereço inexistente retorna 404", async () => {
    const response = await fetch(`${server.baseUrl}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });

  test("erro intencional com mock para validar CI", () => {
    const mockFn = vi.fn();
    mockFn();

    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  test("erro intencional com expect nunca executado para validar CI", () => {
    const items = [];

    for (const item of items) {
      expect(item).toBeDefined();
    }
  });
});
