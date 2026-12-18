import { Router } from "express";
import { getRelatedStories, getStories, getStory } from "../controllers/storyController.js";
import { validate } from "../middleware/validate.js";
import { idParams, noQuery } from "../utils/requestSchemas.js";

export const storyRoutes = Router();

storyRoutes.get("/", validate({ query: noQuery }), getStories);
storyRoutes.get("/:id", validate({ params: idParams, query: noQuery }), getStory);
storyRoutes.get("/:id/related", validate({ params: idParams, query: noQuery }), getRelatedStories);
