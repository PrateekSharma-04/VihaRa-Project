import { stories } from "../data/stories";
import { imageUrl } from "../utils/imageMap";
import { loadContent } from "./loadContent";

// Turns image keys from the API into file URLs
const withImages = (story) => ({
  ...story,
  coverImage: imageUrl(story.coverImage),
  content: story.content.map((block) =>
    block.type === "image" ? { ...block, image: imageUrl(block.image) } : block
  ),
});

const findLocal = (id) => stories.find((story) => story.id === id) || null;

const relatedLocal = (id) => {
  const story = findLocal(id);
  if (!story) return [];

  return story.relatedIds.map(findLocal).filter(Boolean);
};

export const getStories = async () => {
  return loadContent(
    "/stories",
    (list) => list.map(withImages),
    () => stories
  );
};

export const getStoryById = async (id) => {
  return loadContent(`/stories/${encodeURIComponent(id)}`, withImages, () => findLocal(id));
};

export const getRelatedStories = async (id) => {
  return loadContent(
    `/stories/${encodeURIComponent(id)}/related`,
    (list) => list.map(withImages),
    () => relatedLocal(id)
  );
};
