import { describe, expect, it } from "vitest";
import { searchPlaces } from "../../client/src/services/placesService.js";
import { useSeededApi } from "./helpers/seededDb.js";

const get = useSeededApi();

const summary = (results) =>
  results.map((district) => ({
    id: district.id,
    matched: district.matchedPlaces?.map((place) => place.id),
  }));

const queries = ["", "   ", "kalpa", "  KaLpA ", "temple", "valley", "a", "lake", "Lahaul & Spiti", "-", ".", "(", ".*", "[", "\\", "zzzz"];

describe("search", () => {
  it("finds Kinnaur with a matched place for kalpa", async () => {
    const res = await get("/api/search?q=kalpa");
    const kinnaur = res.body.find((district) => district.id === "kinnaur");
    expect(kinnaur.matchedPlaces.map((place) => place.name).join()).toMatch(/kalpa/i);
  });

  it("returns every district for an empty or missing query", async () => {
    expect((await get("/api/search")).body).toHaveLength(12);
    expect((await get("/api/search?q=")).body).toHaveLength(12);
  });

  it.each(queries)("matches the website's local search for %j", async (query) => {
    const res = await get(`/api/search?q=${encodeURIComponent(query)}`);
    expect(res.status).toBe(200);
    expect(summary(res.body)).toEqual(summary(await searchPlaces(query)));
  });

  it("rejects a very long query", async () => {
    expect((await get(`/api/search?q=${"a".repeat(101)}`)).status).toBe(400);
  });
});
