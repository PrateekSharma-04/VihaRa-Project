import { Router } from "express";
import { requireDb } from "../middleware/requireDb.js";
import { districtRoutes } from "./districtRoutes.js";
import { giProductRoutes } from "./giProductRoutes.js";
import { healthRoutes } from "./healthRoutes.js";
import { placeRoutes } from "./placeRoutes.js";
import { programmeRoutes } from "./programmeRoutes.js";
import { safetyRoutes } from "./safetyRoutes.js";
import { searchRoutes } from "./searchRoutes.js";
import { storyRoutes } from "./storyRoutes.js";
import { villageRoutes } from "./villageRoutes.js";

export const routes = Router();

routes.use("/health", healthRoutes);
routes.use("/districts", requireDb, districtRoutes);
routes.use("/places", requireDb, placeRoutes);
routes.use("/stories", requireDb, storyRoutes);
routes.use("/search", requireDb, searchRoutes);
routes.use("/safety", requireDb, safetyRoutes);
routes.use("/villages", requireDb, villageRoutes);
routes.use("/gi-products", requireDb, giProductRoutes);
routes.use("/programmes", requireDb, programmeRoutes);
