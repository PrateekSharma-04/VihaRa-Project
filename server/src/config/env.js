import { isIP } from "node:net";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { z } from "zod";

// server/.env, found from this file so it works from any directory
const envPath = fileURLToPath(new URL("../../.env", import.meta.url));

export const readEnvFile = () => {
  dotenv.config({ path: envPath, quiet: true });
};

// "a, b" -> ["a", "b"]
const toList = (value) => value.split(",").map((item) => item.trim()).filter(Boolean);

const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  MONGODB_URI: z
    .string({ error: "is required" })
    .regex(/^mongodb(\+srv)?:\/\//, "must be a MongoDB connection string"),
  // Web origins allowed to call the API. Local dev origins are added outside production.
  CLIENT_ORIGINS: z.string().default("").transform(toList),
  // Only needed where Node cannot look up the Atlas address
  DNS_SERVERS: z
    .string()
    .default("")
    .transform(toList)
    .refine((servers) => servers.every((server) => isIP(server)), "must be IP addresses"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
});

// Error messages name the variable, never its value
export const parseEnv = (source) => {
  const result = schema.safeParse(source);
  if (result.success) return result.data;

  const problems = result.error.issues.map((issue) => `${issue.path.join(".")} ${issue.message}`);
  throw new Error(`Invalid environment: ${problems.join("; ")}`);
};

export const loadEnv = () => {
  readEnvFile();
  return parseEnv(process.env);
};
