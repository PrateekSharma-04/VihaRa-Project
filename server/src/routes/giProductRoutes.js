import { Router } from "express";
import { getGiProducts } from "../controllers/giProductController.js";
import { validate } from "../middleware/validate.js";
import { noQuery } from "../utils/requestSchemas.js";

export const giProductRoutes = Router();

giProductRoutes.get("/", validate({ query: noQuery }), getGiProducts);
