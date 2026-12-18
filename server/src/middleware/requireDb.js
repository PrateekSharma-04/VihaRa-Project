import { isDbUp } from "../config/db.js";
import { httpError } from "../utils/httpError.js";

// Answers at once instead of waiting for the database to come back
export const requireDb = (req, res, next) => {
  if (isDbUp()) return next();
  next(httpError(503, "DB_UNAVAILABLE", "The database is not available"));
};
