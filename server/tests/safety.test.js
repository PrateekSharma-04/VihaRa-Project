import { describe, expect, it } from "vitest";
import { useSeededApi } from "./helpers/seededDb.js";

const get = useSeededApi();
const scopes = ["national", "state", "district"];

describe("safety", () => {
  it("adds a district's contacts to the national and state ones", async () => {
    const res = await get("/api/safety?district=kinnaur");
    const local = res.body.filter((contact) => contact.scope === "district");

    expect(res.body.some((contact) => contact.phones.includes("112"))).toBe(true);
    expect(local.length).toBe(7);
    expect(local.every((contact) => contact.districtId === "kinnaur")).toBe(true);
    expect(res.body.some((contact) => contact.id.startsWith("police-station") && contact.districtId === "shimla")).toBe(false);

    const order = res.body.map((contact) => scopes.indexOf(contact.scope));
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it("returns only national and state contacts without a district", async () => {
    const res = await get("/api/safety");
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.every((contact) => contact.scope !== "district")).toBe(true);
  });

  it("returns 400 for a bad district", async () => {
    expect((await get("/api/safety?district=")).status).toBe(400);
    expect((await get("/api/safety?distrct=kinnaur")).status).toBe(400);
  });
});
