import pino from "pino";
import { createApp } from "./app.js";
import { connectDb, disconnectDb } from "./config/db.js";
import { resolveOrigins } from "./config/cors.js";
import { loadEnv } from "./config/env.js";
import { describeError } from "./utils/describeError.js";

const env = loadEnv();
const logger = pino({ level: env.LOG_LEVEL });
const isProduction = env.NODE_ENV === "production";
const clientOrigins = resolveOrigins({
  configured: env.CLIENT_ORIGINS,
  nodeEnv: env.NODE_ENV,
  logger,
});
const app = createApp({ clientOrigins, trustProxy: isProduction, logger });

let retryTimer;
let closing = false;

// The server runs without a database, so keep trying to reach it
const connect = async () => {
  try {
    await connectDb(env.MONGODB_URI, { dnsServers: env.DNS_SERVERS });
    logger.info("database connected");
  } catch (error) {
    logger.error(`database connection failed: ${describeError(error)}`);
    if (!closing) retryTimer = setTimeout(connect, 10000);
  }
};

// 0.0.0.0 so the port is reachable from outside a container
const server = app.listen(env.PORT, "0.0.0.0", (error) => {
  if (error) {
    logger.fatal(describeError(error));
    process.exit(1);
  }
  logger.info(`listening on port ${env.PORT}`);
});

connect();

const shutdown = (signal) => {
  if (closing) return;
  closing = true;
  logger.info(`${signal} received, shutting down`);
  clearTimeout(retryTimer);

  // Leave margin under the 10 seconds a container host allows before it kills the process
  setTimeout(() => process.exit(1), 8000).unref();

  server.close(async () => {
    try {
      await disconnectDb();
    } finally {
      process.exit(0);
    }
  });
  server.closeIdleConnections();
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
