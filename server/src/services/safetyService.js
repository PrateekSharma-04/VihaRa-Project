import mongoose from "mongoose";
import { SafetyContact } from "../models/SafetyContact.js";
import { toSafetyContact } from "../utils/toPublic.js";

const scopeOrder = ["national", "state", "district"];

export const listSafetyContacts = async ({ district }) => {
  // Our own operator, so it is marked as safe for sanitizeFilter
  const wide = { scope: mongoose.trusted({ $in: ["national", "state"] }) };
  const filter = district ? { $or: [wide, { scope: "district", districtId: district }] } : wide;
  const contacts = await SafetyContact.find(filter).sort({ order: 1, id: 1 }).lean();

  return contacts
    .sort((a, b) => scopeOrder.indexOf(a.scope) - scopeOrder.indexOf(b.scope))
    .map(toSafetyContact);
};
