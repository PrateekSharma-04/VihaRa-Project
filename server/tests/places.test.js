import { describe, expect, it } from "vitest";
import { useSeededApi } from "./helpers/seededDb.js";

const get = useSeededApi();

describe("places", () => {
  it("pages through all places", async () => {
    const first = await get("/api/places?limit=25");
    const second = await get("/api/places?limit=25&page=2");
    expect(first.body).toMatchObject({ page: 1, limit: 25, total: 30 });
    expect(first.body.data).toHaveLength(25);
    expect(second.body.data).toHaveLength(5);
    const ids = [...first.body.data, ...second.body.data].map((place) => place.id);
    expect(new Set(ids).size).toBe(30);
  });

  it("filters by district and text", async () => {
    const res = await get("/api/places?district=kinnaur&q=KALPA");
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data.every((place) => place.districtId === "kinnaur")).toBe(true);
  });

  it("returns one place or 404", async () => {
    const res = await get("/api/places/gobind-sagar");
    expect(res.body).toMatchObject({ id: "gobind-sagar", districtId: "bilaspur", status: "demo" });
    expect(res.body).not.toHaveProperty("_id");
    expect((await get("/api/places/nowhere")).status).toBe(404);
  });

  it("returns 400 for a bad query", async () => {
    for (const query of ["limit=101", "limit=0", "page=abc", "page=0", "q=a&q=b", "q=%00", "district[$ne]=x"]) {
      const res = await get(`/api/places?${query}`);
      expect(res.status, query).toBe(400);
      expect(res.body.error.code).toBe("BAD_REQUEST");
    }
  });
});
