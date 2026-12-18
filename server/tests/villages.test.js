import { describe, expect, it } from "vitest";
import { Village } from "../src/models/Village.js";
import { useSeededApi } from "./helpers/seededDb.js";

const get = useSeededApi();

describe("villages", () => {
  it("never returns internal rows or research figures", async () => {
    // Stands in for the internal file, which is not in git
    await Village.create({
      id: "test-internal",
      name: "Test",
      districtId: "shimla",
      visibility: "internal",
      networkKm: 1,
      relativeDistance: 1,
      status: "research",
      source: { name: "test", url: null },
    });
    await Village.updateOne({ id: "HPP-01" }, { networkKm: 5, relativeDistance: 2 });

    const res = await get("/api/villages?limit=100");
    expect(res.body.total).toBe(14);
    expect(res.body.data).toHaveLength(14);
    expect(res.body.data.every((village) => village.visibility === "public")).toBe(true);
    expect(JSON.stringify(res.body)).not.toMatch(/networkKm|relativeDistance|test-internal/);

    const shimla = await get("/api/villages?district=shimla&limit=100");
    expect(shimla.body.data.every((village) => village.visibility === "public")).toBe(true);
  });

  it("does not let the query ask for internal rows", async () => {
    expect((await get("/api/villages?visibility=internal")).status).toBe(400);
  });
});
