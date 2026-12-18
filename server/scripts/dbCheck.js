import { connectDb, disconnectDb, getDbName } from "../src/config/db.js";
import { loadEnv } from "../src/config/env.js";
import { describeError } from "../src/utils/describeError.js";

try {
  const env = loadEnv();
  await connectDb(env.MONGODB_URI, { dnsServers: env.DNS_SERVERS });
  console.log("connected", getDbName());
} catch (error) {
  console.error(describeError(error));
  process.exitCode = 1;
} finally {
  await disconnectDb();
}
