import { describeError } from "../utils/describeError.js";

// Errors raised by express.json()
const bodyErrors = {
  "entity.too.large": [413, "PAYLOAD_TOO_LARGE", "Request body is too large"],
  "entity.parse.failed": [400, "BAD_REQUEST", "Request body is not valid JSON"],
};

const toResponse = (error) => {
  if (bodyErrors[error.type]) return bodyErrors[error.type];
  if (error.expose && error.code) return [error.status, error.code, error.message];
  if (error.status >= 400 && error.status < 500) return [error.status, "BAD_REQUEST", "Bad request"];
  return [500, "INTERNAL_ERROR", "Something went wrong"];
};

// Never sends a stack trace
// eslint-disable-next-line no-unused-vars
export const errorHandler = (error, req, res, next) => {
  const [status, code, message] = toResponse(error);
  if (status >= 500) req.log?.error(describeError(error));
  res.status(status).json({ error: { code, message } });
};
