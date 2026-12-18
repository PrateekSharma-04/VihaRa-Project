import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { District } from "../models/District.js";
import { GiProduct } from "../models/GiProduct.js";
import { Place } from "../models/Place.js";
import { Programme } from "../models/Programme.js";
import { SafetyContact } from "../models/SafetyContact.js";
import { Story } from "../models/Story.js";
import { Village } from "../models/Village.js";
import * as schemas from "../utils/seedSchemas.js";

export const seedDir = fileURLToPath(new URL("../../data/seed/", import.meta.url));

const collections = [
  { name: "districts", model: District, files: [["districts.json", schemas.districtSchema]] },
  { name: "places", model: Place, files: [["places.json", schemas.placeSchema]] },
  { name: "stories", model: Story, files: [["stories.json", schemas.storySchema]] },
  {
    name: "safetyContacts",
    model: SafetyContact,
    files: [["safetyContacts.json", schemas.safetyContactSchema]],
  },
  { name: "giProducts", model: GiProduct, files: [["giProducts.json", schemas.giProductSchema]] },
  { name: "programmes", model: Programme, files: [["programmes.json", schemas.programmeSchema]] },
  {
    name: "villages",
    model: Village,
    files: [
      ["villages.json", schemas.publicVillageSchema],
      ["villages.internal.json", schemas.internalVillageSchema],
    ],
  },
];

// Returns null only for a missing internal file, which is not in git
const readJson = async (dir, file) => {
  try {
    return JSON.parse(await readFile(path.join(dir, file), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT" && file.endsWith(".internal.json")) return null;
    throw new Error(`${file}: ${error.code === "ENOENT" ? "file is missing" : "is not valid JSON"}`);
  }
};

// Reports file, record id and field, never the value
const parseFile = (file, schema, rows, problems) => {
  if (!Array.isArray(rows)) {
    problems.push(`${file}: must be a list`);
    return [];
  }

  return rows.flatMap((row, index) => {
    const result = schema.safeParse(row);
    if (result.success) return [result.data];

    for (const issue of result.error.issues) {
      problems.push(`${file} ${row?.id ?? `#${index}`} ${issue.path.join(".")}: ${issue.message}`);
    }
    return [];
  });
};

// Ids must be unique and must point at records that exist
const checkLinks = (data, problems) => {
  for (const [name, rows] of Object.entries(data)) {
    const seen = new Set();
    for (const row of rows) {
      if (seen.has(row.id)) problems.push(`${name} ${row.id}: duplicate id`);
      seen.add(row.id);
    }
  }

  const districtIds = new Set(data.districts.map((row) => row.id));
  const storyIds = new Set(data.stories.map((row) => row.id));

  // Villages are left out: research rows include districts outside Himachal
  for (const name of ["places", "safetyContacts", "giProducts", "programmes"]) {
    for (const row of data[name]) {
      if (row.districtId && !districtIds.has(row.districtId)) {
        problems.push(`${name} ${row.id}: unknown districtId`);
      }
    }
  }

  for (const story of data.stories) {
    if (story.relatedIds.some((relatedId) => !storyIds.has(relatedId))) {
      problems.push(`stories ${story.id}: unknown relatedIds`);
    }
  }
};

// Reads and checks every file before anything is written
export const readSeedData = async (dir = seedDir) => {
  const data = {};
  const problems = [];

  for (const { name, files } of collections) {
    data[name] = [];
    for (const [file, schema] of files) {
      const rows = await readJson(dir, file);
      if (rows !== null) data[name].push(...parseFile(file, schema, rows, problems));
    }
  }

  if (!problems.length) checkLinks(data, problems);
  if (problems.length) throw new Error(`Seed data is invalid:\n${problems.join("\n")}`);

  return data;
};

// Upserts by id; never deletes a record
const toUpsert = (row) => {
  const { location, ...fields } = row;
  const update = { $set: location ? { ...fields, location } : fields };
  // A village whose coordinates were removed must not keep the old point
  if (location === null) update.$unset = { location: 1 };

  return { updateOne: { filter: { id: row.id }, update, upsert: true } };
};

export const writeSeedData = async (data) => {
  const counts = {};

  for (const { name, model } of collections) {
    await model.createIndexes();
    if (data[name].length) await model.bulkWrite(data[name].map(toUpsert));
    counts[name] = await model.countDocuments();
  }

  counts.villagesPublic = await Village.countDocuments({ visibility: "public" });
  counts.villagesInternal = await Village.countDocuments({ visibility: "internal" });

  return counts;
};

export const countSeedData = (data) => ({
  ...Object.fromEntries(Object.entries(data).map(([name, rows]) => [name, rows.length])),
  villagesPublic: data.villages.filter((row) => row.visibility === "public").length,
  villagesInternal: data.villages.filter((row) => row.visibility === "internal").length,
});
