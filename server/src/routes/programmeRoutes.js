import { Router } from "express";
import { getProgrammes } from "../controllers/programmeController.js";
import { validate } from "../middleware/validate.js";
import { districtQuery } from "../utils/requestSchemas.js";

export const programmeRoutes = Router();

programmeRoutes.get("/", validate({ query: districtQuery }), getProgrammes);
