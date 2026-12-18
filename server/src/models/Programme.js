import mongoose from "mongoose";
import { createSchema } from "./createSchema.js";

const schema = createSchema({
  villageOrCluster: { type: String, required: true },
  districtId: { type: String, index: true },
  programme: String,
  runBy: String,
  year: { type: Number, default: null },
  detail: String,
  order: Number,
});

export const Programme = mongoose.model("Programme", schema);
