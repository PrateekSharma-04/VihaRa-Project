import { Router } from "express";
import { getPlace, getPlaces } from "../controllers/placeController.js";
import { validate } from "../middleware/validate.js";
import { idParams, noQuery, placeQuery } from "../utils/requestSchemas.js";

export const placeRoutes = Router();

placeRoutes.get("/", validate({ query: placeQuery }), getPlaces);
placeRoutes.get("/:id", validate({ params: idParams, query: noQuery }), getPlace);
