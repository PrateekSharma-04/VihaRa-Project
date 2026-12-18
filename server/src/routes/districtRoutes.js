import { Router } from "express";
import { getDistrict, getDistricts } from "../controllers/districtController.js";
import { validate } from "../middleware/validate.js";
import { idParams, noQuery } from "../utils/requestSchemas.js";

export const districtRoutes = Router();

districtRoutes.get("/", validate({ query: noQuery }), getDistricts);
districtRoutes.get("/:id", validate({ params: idParams, query: noQuery }), getDistrict);
