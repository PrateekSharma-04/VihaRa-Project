import { MongoMemoryServer } from "mongodb-memory-server";
import { afterAll, beforeAll, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../../src/app.js";
import { connectDb, disconnectDb } from "../../src/config/db.js";
import { readSeedData, writeSeedData } from "../../src/services/seedService.js";

// An in-memory database holding the seed files, and a fresh app per test
export const useSeededApi = () => {
  let mongo;
  let app;

  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    await connectDb(mongo.getUri());
    await writeSeedData(await readSeedData());
  });

  beforeEach(() => {
    app = createApp();
  });

  afterAll(async () => {
    await disconnectDb();
    await mongo?.stop();
  });

  return (url) => request(app).get(url);
};
