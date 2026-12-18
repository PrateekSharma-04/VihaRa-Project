import { Router } from "express";
import { getSafetyContacts } from "../controllers/safetyController.js";
import { validate } from "../middleware/validate.js";
import { districtQuery } from "../utils/requestSchemas.js";

export const safetyRoutes = Router();

safetyRoutes.get("/", validate({ query: districtQuery }), getSafetyContacts);
