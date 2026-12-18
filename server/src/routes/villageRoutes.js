import { Router } from "express";
import { getVillages } from "../controllers/villageController.js";
import { validate } from "../middleware/validate.js";
import { villageQuery } from "../utils/requestSchemas.js";

export const villageRoutes = Router();

villageRoutes.get("/", validate({ query: villageQuery }), getVillages);
