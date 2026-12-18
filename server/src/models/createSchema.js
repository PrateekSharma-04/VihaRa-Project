import mongoose from "mongoose";

export const statuses = ["demo", "research", "to-verify", "official", "verified"];

const sourceSchema = new mongoose.Schema({ name: String, url: String }, { _id: false });

const hideInternalFields = (doc, output) => {
  delete output._id;
  delete output.__v;
  return output;
};

// Shared by every model: string id, status, source and timestamps
export const createSchema = (fields) =>
  new mongoose.Schema(
    {
      id: { type: String, required: true, unique: true },
      ...fields,
      status: { type: String, enum: statuses, required: true },
      source: { type: sourceSchema, required: true },
    },
    {
      strict: true,
      timestamps: true,
      // "id" is our own field, not the Mongoose alias for _id
      id: false,
      toJSON: { transform: hideInternalFields },
    }
  );
