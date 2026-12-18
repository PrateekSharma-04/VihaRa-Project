import { findRelatedStories, findStory, listStories } from "../services/storyService.js";
import { found } from "../utils/found.js";

export const getStories = async (req, res) => {
  res.json(await listStories());
};

export const getStory = async (req, res) => {
  res.json(found(await findStory(res.locals.params.id), "Story"));
};

export const getRelatedStories = async (req, res) => {
  res.json(found(await findRelatedStories(res.locals.params.id), "Story"));
};
