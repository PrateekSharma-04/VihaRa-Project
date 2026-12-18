import { describe, expect, it } from "vitest";
import { districts as local } from "../../client/src/data/districts.js";
import { imageKey } from "./helpers/imageKey.js";
import { useSeededApi } from "./helpers/seededDb.js";

const get = useSeededApi();

const asLocal = ({ heroImage, places, ...district }) => ({
  ...district,
  heroImage: imageKey(heroImage),
  places: places.map((place) => ({ ...place, image: imageKey(place.image) })),
});

describe("districts", () => {
  it("returns the 12 districts in the website's shape and order", async () => {
    const res = await get("/api/districts");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(12);

    res.body.forEach((district, index) => {
      const { status, source, ...shape } = district;
      expect(status).toBeDefined();
      expect(source.name).toBeDefined();
      expect(Object.keys(shape).sort()).toEqual(Object.keys(local[index]).sort());
      expect(shape).toEqual(asLocal(local[index]));
    });
  });

  it("returns one district", async () => {
    const res = await get("/api/districts/kinnaur");
    expect(res.status).toBe(200);
    expect(res.body.id).toBe("kinnaur");
    expect(res.body.places.length).toBeGreaterThan(0);
  });

  it("returns 404 for an unknown district", async () => {
    const res = await get("/api/districts/atlantis");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: { code: "NOT_FOUND", message: "District not found" } });
  });

  it("rejects a bad id and unknown parameters", async () => {
    for (const url of ["/api/districts/a%24b", "/api/districts?nope=1"]) {
      const res = await get(url);
      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe("BAD_REQUEST");
    }
  });

  it("sends rate-limit headers and stops after 100 requests", async () => {
    const first = await get("/api/districts/kinnaur");
    expect(first.headers["ratelimit-policy"]).toBeDefined();
    expect(first.headers.ratelimit).toBeDefined();

    for (let count = 1; count < 100; count += 1) await get("/api/health");
    const blocked = await get("/api/health");
    expect(blocked.status).toBe(429);
    expect(blocked.body.error.code).toBe("RATE_LIMITED");
  });
});
