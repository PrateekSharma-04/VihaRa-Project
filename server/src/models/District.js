import mongoose from "mongoose";
import { createSchema } from "./createSchema.js";

const schema = createSchema({
  name: { type: String, required: true },
  region: String,
  landscapes: [String],
  tagline: String,
  heroImage: { type: String, default: null },
  overview: String,
  bestTime: String,
  quickFacts: [new mongoose.Schema({ label: String, value: String }, { _id: false })],
  culture: { title: String, content: String },
  tips: [String],
  order: Number,
});

export const District = mongoose.model("District", schema);
