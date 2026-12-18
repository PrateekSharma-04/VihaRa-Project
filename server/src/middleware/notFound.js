import { httpError } from "../utils/httpError.js";

export const notFound = (req, res, next) => {
  next(httpError(404, "NOT_FOUND", "Route not found"));
};
