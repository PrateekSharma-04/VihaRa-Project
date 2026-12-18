import { rateLimit as expressRateLimit } from "express-rate-limit";

const perFifteenMinutes = (limit) => () =>
  expressRateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: { code: "RATE_LIMITED", message: "Too many requests, try again later" } },
  });

// Every request, per IP
export const rateLimit = perFifteenMinutes(300);

// Stricter, for write routes. None exist yet: add it to them when they do.
export const writeRateLimit = perFifteenMinutes(20);
