import mongoose from "mongoose";
import { createSchema } from "./createSchema.js";

const schema = createSchema({
  districtId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  description: String,
  image: { type: String, default: null },
  order: Number,
});

export const Place = mongoose.model("Place", schema);
