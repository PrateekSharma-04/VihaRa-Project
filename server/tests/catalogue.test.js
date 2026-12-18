import { describe, expect, it } from "vitest";
import { useSeededApi } from "./helpers/seededDb.js";

const get = useSeededApi();

describe("catalogue", () => {
  it("lists GI products", async () => {
    const res = await get("/api/gi-products");
    expect(res.body).toHaveLength(10);
    expect(res.body[0]).not.toHaveProperty("_id");
  });

  it("lists programmes, optionally for one district", async () => {
    expect((await get("/api/programmes")).body).toHaveLength(12);
    const res = await get("/api/programmes?district=kinnaur");
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.every((programme) => programme.districtId === "kinnaur")).toBe(true);
  });
});
