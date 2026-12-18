import { z } from "zod";
import { pageFields } from "./pagination.js";

const id = z
  .string()
  .max(100)
  .regex(/^[A-Za-z0-9]+(-[A-Za-z0-9]+)*$/, "is not a valid id");

// MongoDB patterns cannot hold a null character
const searchText = z
  .string()
  .trim()
  .max(100)
  .refine((text) => !text.includes("\0"), "has characters that cannot be searched")
  .default("");

// Unknown parameters are rejected, so a typo does not pass silently
export const noQuery = z.strictObject({});
export const idParams = z.strictObject({ id });
export const districtQuery = z.strictObject({ district: id.optional() });
export const searchQuery = z.strictObject({ q: searchText });
export const placeQuery = z.strictObject({ district: id.optional(), q: searchText, ...pageFields });
export const villageQuery = z.strictObject({ district: id.optional(), ...pageFields });
