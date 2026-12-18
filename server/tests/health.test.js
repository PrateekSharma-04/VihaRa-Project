import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { connectDb, disconnectDb } from "../src/config/db.js";
import { parseEnv } from "../src/config/env.js";
import { describeError } from "../src/utils/describeError.js";

const app = createApp();

describe("health", () => {
  it("reports db down without crashing", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: "ok", db: "down" });
    expect(typeof res.body.uptime).toBe("number");
  });

  it("answers while the database is unreachable", async () => {
    const attempt = connectDb("mongodb://127.0.0.1:1/test").catch((error) => error);
    const during = await request(app).get("/api/health");
    expect(during.body.db).toBe("down");

    expect(await attempt).toBeInstanceOf(Error);
    const after = await request(app).get("/api/health");
    expect(after.body.db).toBe("down");
    const data = await request(app).get("/api/districts");
    expect(data.status).toBe(503);
    expect(data.body.error.code).toBe("DB_UNAVAILABLE");
    await disconnectDb();
  });

  it("reports db up when connected", async () => {
    const mongo = await MongoMemoryServer.create();
    try {
      await connectDb(mongo.getUri());
      const res = await request(app).get("/api/health");
      expect(res.body.db).toBe("up");
    } finally {
      await disconnectDb();
      await mongo.stop();
    }
  });
});

describe("app", () => {
  it("returns 404 in the error shape", async () => {
    const res = await request(app).get("/api/nope");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: { code: "NOT_FOUND", message: "Route not found" } });
  });

  it("rejects a body over 10 kb and broken JSON", async () => {
    const big = await request(app).post("/api/health").send({ text: "a".repeat(11000) });
    expect(big.status).toBe(413);
    const broken = await request(app).post("/api/health").type("json").send("{");
    expect(broken.status).toBe(400);
    expect(broken.body.error.code).toBe("BAD_REQUEST");
  });

  it("sets security and rate-limit headers", async () => {
    const res = await request(app).get("/api/health").set("Origin", "http://localhost:5173");
    expect(res.headers["x-powered-by"]).toBeUndefined();
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
    expect(res.headers["access-control-allow-origin"]).toBe("http://localhost:5173");
    expect(res.headers["ratelimit-policy"]).toBeDefined();
  });

  it("does not allow other origins", async () => {
    const res = await request(app).get("/api/health").set("Origin", "http://example.com");
    expect(res.headers["access-control-allow-origin"]).toBeUndefined();
  });
});

describe("secrets", () => {
  it("keeps values out of env errors", () => {
    expect(() => parseEnv({ MONGODB_URI: "secret-value" })).toThrow(/MONGODB_URI/);
    expect(() => parseEnv({ MONGODB_URI: "secret-value" })).not.toThrow(/secret-value/);
  });

  it("reads DNS_SERVERS as an optional list of IPs", () => {
    const base = { MONGODB_URI: "mongodb://localhost/test" };
    expect(parseEnv(base).DNS_SERVERS).toEqual([]);
    expect(parseEnv({ ...base, DNS_SERVERS: "" }).DNS_SERVERS).toEqual([]);
    expect(parseEnv({ ...base, DNS_SERVERS: "1.1.1.1, 8.8.8.8" }).DNS_SERVERS).toEqual(["1.1.1.1", "8.8.8.8"]);
    expect(() => parseEnv({ ...base, DNS_SERVERS: "router" })).toThrow(/DNS_SERVERS/);
  });

  it("removes connection strings and Atlas hosts from errors", () => {
    const uri = [["mongodb", "srv:"].join("+"), "", "user:pass@c0.abc.mongodb.net/vihara"].join("/");
    const text = describeError(new Error(`bad ${uri} at c0-shard.abc.mongodb.net:27017`));
    expect(text).toBe("Error: bad <uri> at <host>");
  });
});
