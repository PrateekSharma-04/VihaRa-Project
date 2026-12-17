import { useParams } from "react-router-dom";
import StoryDetailHero from "../components/stories/StoryDetailHero";
import StoryContent from "../components/stories/StoryContent";
import RelatedStories from "../components/stories/RelatedStories";
import NotFound from "./NotFound";
import useServiceData from "../hooks/useServiceData";
import { getStoryById } from "../services/storiesService";

const StoryDetail = () => {
  const { storyId } = useParams();
  const { data: story, loading } = useServiceData(getStoryById, storyId);

  // Waiting for data
  if (loading) {
    return <div className="min-h-screen bg-cream" aria-busy="true" />;
  }

  // Unknown story
  if (!story) return <NotFound />;

  return (
    <>
      <title>{`${story.title} | VihaRa`}</title>
      <meta name="description" content={story.excerpt} />

      <StoryDetailHero story={story} />
      <div className="bg-white">
        <StoryContent blocks={story.content} />
      </div>
      <RelatedStories storyId={story.id} />
    </>
  );
};

export default StoryDetail;
