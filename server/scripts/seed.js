import { connectDb, disconnectDb, getDbName } from "../src/config/db.js";
import { loadEnv, readEnvFile } from "../src/config/env.js";
import { countSeedData, readSeedData, writeSeedData } from "../src/services/seedService.js";
import { describeError } from "../src/utils/describeError.js";

const dryRun = process.argv.includes("--dry-run");

const printCounts = (counts) => {
  for (const [name, count] of Object.entries(counts)) console.log(`${name}: ${count}`);
};

try {
  readEnvFile();
  if (process.env.NODE_ENV === "production") {
    throw new Error("Seeding is not allowed when NODE_ENV=production");
  }

  const data = await readSeedData();

  if (dryRun) {
    console.log("Dry run: files are valid, database not touched");
    printCounts(countSeedData(data));
  } else {
    const env = loadEnv();
    await connectDb(env.MONGODB_URI, { dnsServers: env.DNS_SERVERS });
    console.log(`Seeding database ${getDbName()}`);
    printCounts(await writeSeedData(data));
  }
} catch (error) {
  console.error(describeError(error));
  process.exitCode = 1;
} finally {
  await disconnectDb();
}
