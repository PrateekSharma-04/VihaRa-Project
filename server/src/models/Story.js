import mongoose from "mongoose";
import { createSchema } from "./createSchema.js";

// Only the fields a block has are stored
const blockSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["paragraph", "heading", "quote", "image"], required: true },
    text: String,
    image: String,
    caption: String,
  },
  { _id: false }
);

const schema = createSchema({
  title: { type: String, required: true },
  category: String,
  excerpt: String,
  coverImage: { type: String, default: null },
  author: String,
  date: String,
  readTime: String,
  content: [blockSchema],
  relatedIds: [String],
  order: Number,
});

export const Story = mongoose.model("Story", schema);
