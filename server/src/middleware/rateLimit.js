import { rateLimit as expressRateLimit } from "express-rate-limit";

// 100 requests per 15 minutes per IP
export const rateLimit = () =>
  expressRateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: { code: "RATE_LIMITED", message: "Too many requests, try again later" } },
  });
