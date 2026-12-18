import dns from "node:dns";
import mongoose from "mongoose";

mongoose.set("sanitizeFilter", true);
mongoose.set("strictQuery", true);

export const connectDb = (uri, { dnsServers = [] } = {}) => {
  if (dnsServers.length) dns.setServers(dnsServers);
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
};

export const disconnectDb = () => mongoose.disconnect();

export const isDbUp = () => mongoose.connection.readyState === 1;

export const getDbName = () => mongoose.connection.name;
