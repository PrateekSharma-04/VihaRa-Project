import { describe, expect, it } from "vitest";
import { stories as local } from "../../client/src/data/stories.js";
import { imageKey } from "./helpers/imageKey.js";
import { useSeededApi } from "./helpers/seededDb.js";

const get = useSeededApi();

const asLocal = (story) => ({
  ...story,
  coverImage: imageKey(story.coverImage),
  content: story.content.map((block) =>
    block.image ? { ...block, image: imageKey(block.image) } : block
  ),
});

const withoutProvenance = (story) => {
  const shape = { ...story };
  delete shape.status;
  delete shape.source;
  return shape;
};

describe("stories", () => {
  it("returns the stories as the website has them", async () => {
    const res = await get("/api/stories");
    expect(res.body.map(withoutProvenance)).toEqual(local.map(asLocal));
  });

  it("returns one story and its related stories in order", async () => {
    const story = local[0];
    expect((await get(`/api/stories/${story.id}`)).body.title).toBe(story.title);

    const related = await get(`/api/stories/${story.id}/related`);
    expect(related.body.map((item) => item.id)).toEqual(story.relatedIds);
  });

  it("returns 404 for an unknown story", async () => {
    expect((await get("/api/stories/nope")).status).toBe(404);
    expect((await get("/api/stories/nope/related")).status).toBe(404);
  });
});
