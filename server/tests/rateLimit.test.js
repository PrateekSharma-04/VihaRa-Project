import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { writeRateLimit } from "../src/middleware/rateLimit.js";

const expectLimit = async (send, limit) => {
  for (let count = 1; count <= limit; count += 1) {
    expect((await send()).status).toBe(200);
  }
  const blocked = await send();
  expect(blocked.status).toBe(429);
  expect(blocked.body.error.code).toBe("RATE_LIMITED");
};

describe("rate limits", () => {
  it("allows 300 reads, then answers 429", async () => {
    const app = createApp();
    await expectLimit(() => request(app).get("/api/health"), 300);
  });

  it("allows 20 writes with the write limit", async () => {
    const app = express();
    app.post("/", writeRateLimit(), (req, res) => res.json({}));
    await expectLimit(() => request(app).post("/"), 20);
  });
});
