import { isDbUp } from "../config/db.js";

export const getHealth = (req, res) => {
  res.json({ status: "ok", db: isDbUp() ? "up" : "down", uptime: process.uptime() });
};
