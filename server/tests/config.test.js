import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { createApp } from "../src/app.js";
import { resolveOrigins } from "../src/config/cors.js";
import { parseEnv } from "../src/config/env.js";

const base = { MONGODB_URI: "mongodb://localhost/test" };

describe("CLIENT_ORIGINS", () => {
  it("reads a comma-separated list and trims spaces", () => {
    const env = parseEnv({ ...base, CLIENT_ORIGINS: " https://a.app , https://b.app ,," });
    expect(env.CLIENT_ORIGINS).toEqual(["https://a.app", "https://b.app"]);
    expect(parseEnv(base).CLIENT_ORIGINS).toEqual([]);
  });

  it("adds the local dev origins outside production", () => {
    const origins = resolveOrigins({ configured: ["https://a.app/"], nodeEnv: "development" });
    expect(origins).toContain("https://a.app");
    expect(origins).toContain("http://localhost:5173");
  });

  it("allows only the listed origins in production", () => {
    const origins = resolveOrigins({ configured: ["https://a.app"], nodeEnv: "production" });
    expect(origins).toEqual(["https://a.app"]);
  });

  it("allows no origin and warns when production has none", () => {
    const logger = { warn: vi.fn() };
    expect(resolveOrigins({ configured: [], nodeEnv: "production", logger })).toEqual([]);
    expect(logger.warn).toHaveBeenCalledOnce();
  });

  it("sends no CORS header when the list is empty", async () => {
    const app = createApp({ clientOrigins: [] });
    const res = await request(app).get("/api/health").set("Origin", "http://localhost:5173");
    expect(res.status).toBe(200);
    expect(res.headers["access-control-allow-origin"]).toBeUndefined();
  });
});

describe("trust proxy", () => {
  it("is off by default and set to one hop when asked", () => {
    expect(createApp().get("trust proxy")).toBe(false);
    expect(createApp({ trustProxy: true }).get("trust proxy")).toBe(1);
  });
});
