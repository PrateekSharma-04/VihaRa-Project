import { Router } from "express";
import { getSearchResults } from "../controllers/searchController.js";
import { validate } from "../middleware/validate.js";
import { searchQuery } from "../utils/requestSchemas.js";

export const searchRoutes = Router();

searchRoutes.get("/", validate({ query: searchQuery }), getSearchResults);
