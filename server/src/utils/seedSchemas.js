import { z } from "zod";
import { statuses } from "../models/createSchema.js";

const text = z.string().min(1);
const optionalText = text.nullable();
// Kebab-case ids, plus catalogue codes such as "HPP-01"
const id = z.string().regex(/^[A-Za-z0-9]+(-[A-Za-z0-9]+)*$/, "is not a valid id");
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "must be YYYY-MM-DD");

// Every record: known fields only
const record = (fields) =>
  z.strictObject({
    id,
    ...fields,
    order: z.number().int(),
    status: z.enum(statuses),
    source: z.strictObject({ name: text, url: z.url().nullable() }),
  });

export const districtSchema = record({
  name: text,
  region: id,
  landscapes: z.array(id),
  tagline: text,
  heroImage: optionalText,
  overview: text,
  bestTime: text,
  quickFacts: z.array(z.strictObject({ label: text, value: text })),
  culture: z.strictObject({ title: text, content: text }),
  tips: z.array(text),
});

export const placeSchema = record({
  districtId: id,
  name: text,
  description: text,
  image: optionalText,
});

const blockSchema = z.discriminatedUnion("type", [
  z.strictObject({ type: z.enum(["paragraph", "heading", "quote"]), text }),
  z.strictObject({ type: z.literal("image"), image: text, caption: text }),
]);

export const storySchema = record({
  title: text,
  category: text,
  excerpt: text,
  coverImage: optionalText,
  author: text,
  date,
  readTime: text,
  content: z.array(blockSchema),
  relatedIds: z.array(id),
});

export const safetyContactSchema = record({
  name: text,
  type: text,
  scope: z.enum(["national", "state", "district"]),
  districtId: id.nullable(),
  phone: optionalText,
  phones: z.array(text),
  email: optionalText,
  place: optionalText,
  lastChecked: date,
  notes: optionalText,
});

export const giProductSchema = record({
  name: text,
  kind: text,
  area: text,
  districtId: id.nullable(),
  registryDetail: optionalText,
  verificationNote: text,
});

export const programmeSchema = record({
  villageOrCluster: text,
  districtId: id,
  programme: text,
  runBy: text,
  year: z.number().int().nullable(),
  detail: text,
});

// The seed files hold {lat, lon}; the database holds a GeoJSON point
const location = z
  .strictObject({ lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180) })
  .nullable()
  .transform((value) => value && { type: "Point", coordinates: [value.lon, value.lat] });

const villageFields = {
  name: text,
  districtId: id,
  state: text,
  role: text,
  zone: optionalText,
  networkKm: z.number().nullable(),
  relativeDistance: z.number().nullable(),
  inPilot: text,
  recognitions: optionalText,
  baseTown: text,
  pincode: z.string().regex(/^\d{6}$/).nullable(),
  location,
  coordSource: optionalText,
  scope: text,
  notes: optionalText,
};

// Each file may only hold its own visibility, so a misplaced row cannot go public
export const publicVillageSchema = record({ ...villageFields, visibility: z.literal("public") });
export const internalVillageSchema = record({ ...villageFields, visibility: z.literal("internal") });
