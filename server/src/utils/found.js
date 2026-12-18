import { httpError } from "./httpError.js";

// Turns an empty lookup into a 404
export const found = (record, what) => {
  if (!record) throw httpError(404, "NOT_FOUND", `${what} not found`);
  return record;
};
