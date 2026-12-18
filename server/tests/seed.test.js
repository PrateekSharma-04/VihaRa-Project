import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { MongoMemoryServer } from "mongodb-memory-server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { connectDb, disconnectDb } from "../src/config/db.js";
import { Village } from "../src/models/Village.js";
import { countSeedData, readSeedData, seedDir, writeSeedData } from "../src/services/seedService.js";

let mongo;
let data;
let copy;

// The internal file is not in git, so counts follow what is on disk
beforeAll(async () => {
  data = await readSeedData();
  mongo = await MongoMemoryServer.create();
  await connectDb(mongo.getUri());
  copy = await mkdtemp(path.join(tmpdir(), "vihara-seed-"));
  await cp(seedDir, copy, { recursive: true });
});

afterAll(async () => {
  await disconnectDb();
  await mongo?.stop();
  if (copy) await rm(copy, { recursive: true, force: true });
});

const editFile = async (file, change) => {
  const target = path.join(copy, file);
  const rows = JSON.parse(await readFile(target, "utf8"));
  change(rows);
  await writeFile(target, JSON.stringify(rows));
};

describe("seed", () => {
  it("gives the same counts when run twice", async () => {
    const first = await writeSeedData(data);
    const second = await writeSeedData(data);
    expect(second).toEqual(first);
    expect(first).toEqual(countSeedData(data));
    expect(first).toMatchObject({ districts: 12, places: 30, stories: 6, safetyContacts: 35 });
    expect(first).toMatchObject({ giProducts: 10, programmes: 12, villagesPublic: 14 });
  });

  it("stores coordinates as GeoJSON and leaves them out when unknown", async () => {
    const source = data.villages.find((village) => village.location);
    const unknown = await Village.findOne({ id: "HPP-01" }).lean();
    expect(unknown).not.toHaveProperty("location");

    // Only the internal file has coordinates
    if (!source) return;
    const stored = await Village.findOne({ id: source.id }).lean();
    expect(stored.location).toEqual(source.location);

    await writeSeedData({ ...data, villages: [{ ...source, location: null }] });
    expect(await Village.findOne({ id: source.id }).lean()).not.toHaveProperty("location");
  });

  it("hides _id and __v in JSON", async () => {
    const json = (await Village.findOne({ id: "HPP-01" })).toJSON();
    expect(json).not.toHaveProperty("_id");
    expect(json).not.toHaveProperty("__v");
    expect(json.id).toBe("HPP-01");
  });

  it("rejects an internal row in the public file", async () => {
    await editFile("villages.json", (rows) => {
      rows[0].visibility = "internal";
    });
    await expect(readSeedData(copy)).rejects.toThrow(/villages\.json HPP-01 visibility/);
  });
});
