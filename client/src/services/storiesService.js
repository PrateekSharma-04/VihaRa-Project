import { stories } from "../data/stories";

export const getStories = async () => {
  return stories;
};

export const getStoryById = async (id) => {
  return stories.find((story) => story.id === id) || null;
};

export const getRelatedStories = async (id) => {
  const story = stories.find((item) => item.id === id);
  if (!story) return [];

  return story.relatedIds
    .map((relatedId) => stories.find((item) => item.id === relatedId))
    .filter(Boolean);
};
