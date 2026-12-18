import mongoose from "mongoose";
import { createSchema } from "./createSchema.js";

const schema = createSchema({
  name: { type: String, required: true },
  type: { type: String },
  scope: { type: String, enum: ["national", "state", "district"], required: true },
  districtId: { type: String, default: null, index: true },
  phone: { type: String, default: null },
  phones: [String],
  email: { type: String, default: null },
  place: { type: String, default: null },
  lastChecked: String,
  notes: { type: String, default: null },
  order: Number,
});

export const SafetyContact = mongoose.model("SafetyContact", schema);
