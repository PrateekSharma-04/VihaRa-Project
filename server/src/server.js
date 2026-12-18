import pino from "pino";
import { createApp } from "./app.js";
import { connectDb, disconnectDb } from "./config/db.js";
import { loadEnv } from "./config/env.js";
import { describeError } from "./utils/describeError.js";

const env = loadEnv();
const logger = pino({ level: env.LOG_LEVEL });
const app = createApp({ clientOrigins: env.CLIENT_ORIGINS, logger });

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

const server = app.listen(env.PORT, (error) => {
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

  // Do not hang on open connections
  setTimeout(() => process.exit(1), 10000).unref();

  server.close(async () => {
    await disconnectDb();
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
