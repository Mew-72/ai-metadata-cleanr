import { afterEach, expect, it, vi } from "vitest";
import { GET } from "../../src/app/indexnow-key.txt/route";

afterEach(() => vi.unstubAllEnvs());

it("serves the exact UTF-8 verification key in production", async () => {
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubEnv("INDEXNOW_KEY", "IndexNow-123");
  const response = GET();
  expect(response.status).toBe(200);
  expect(response.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
  expect(await response.text()).toBe("IndexNow-123");
});

it.each([
  ["production", "", 404],
  ["production", "short", 503],
  ["production", "x".repeat(129), 503],
  ["production", "IndexNow-123\n", 503],
  ["preview", "IndexNow-123", 404],
  ["development", "IndexNow-123", 404],
] as const)("checks the key in %s (case %#)", async (env, key, status) => {
  vi.stubEnv("VERCEL_ENV", env);
  vi.stubEnv("INDEXNOW_KEY", key);
  const response = GET();
  expect(response.status).toBe(status);
  if (key) expect(await response.text()).not.toContain(key);
});
