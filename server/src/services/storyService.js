import { Story } from "../models/Story.js";
import { toStory } from "../utils/toPublic.js";

export const listStories = async () => {
  const stories = await Story.find().sort({ order: 1, id: 1 }).lean();
  return stories.map(toStory);
};

export const findStory = async (id) => {
  const story = await Story.findOne({ id }).lean();
  return story && toStory(story);
};

// In the order the story lists them
export const findRelatedStories = async (id) => {
  const story = await Story.findOne({ id }).lean();
  if (!story) return null;

  const related = await Promise.all(story.relatedIds.map(findStory));
  return related.filter(Boolean);
};
