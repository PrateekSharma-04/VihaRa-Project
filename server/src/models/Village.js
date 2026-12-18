import mongoose from "mongoose";
import { createSchema } from "./createSchema.js";

// GeoJSON: coordinates are [lon, lat]
const pointSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["Point"], required: true },
    coordinates: { type: [Number], required: true },
  },
  { _id: false }
);

const schema = createSchema({
  name: { type: String, required: true },
  districtId: { type: String, required: true, index: true },
  state: String,
  role: String,
  zone: { type: String, default: null },
  inPilot: String,
  recognitions: { type: String, default: null },
  baseTown: String,
  pincode: { type: String, default: null },
  location: { type: pointSchema, default: undefined },
  coordSource: { type: String, default: null },
  visibility: { type: String, enum: ["public", "internal"], required: true, index: true },
  scope: String,
  networkKm: { type: Number, default: null },
  relativeDistance: { type: Number, default: null },
  notes: { type: String, default: null },
  order: Number,
});

schema.index({ location: "2dsphere" }, { sparse: true });

export const Village = mongoose.model("Village", schema);
