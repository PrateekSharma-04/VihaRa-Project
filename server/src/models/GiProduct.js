import mongoose from "mongoose";
import { createSchema } from "./createSchema.js";

const schema = createSchema({
  name: { type: String, required: true },
  kind: String,
  area: String,
  districtId: { type: String, default: null },
  registryDetail: { type: String, default: null },
  verificationNote: String,
  order: Number,
});

export const GiProduct = mongoose.model("GiProduct", schema);
