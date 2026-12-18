import { httpError } from "../utils/httpError.js";

// Checks params and query; controllers read the result from res.locals
export const validate =
  ({ params, query }) =>
  (req, res, next) => {
    for (const [key, schema] of Object.entries({ params, query })) {
      if (!schema) continue;

      const result = schema.safeParse(req[key] ?? {});
      if (!result.success) {
        const [issue] = result.error.issues;
        const field = issue.path.join(".") || issue.keys?.join(", ") || key;
        return next(httpError(400, "BAD_REQUEST", `${field}: ${issue.message}`));
      }
      res.locals[key] = result.data;
    }

    next();
  };
