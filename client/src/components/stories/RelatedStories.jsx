import Container from "../common/Container";
import StoryCard from "../ui/StoryCard";
import useServiceData from "../../hooks/useServiceData";
import { getRelatedStories } from "../../services/storiesService";

const RelatedStories = ({ storyId }) => {
  const { data } = useServiceData(getRelatedStories, storyId);
  const related = data || [];

  if (related.length === 0) return null;

  return (
    <section className="bg-cream py-16">
      <Container>
        <h2 className="font-serif text-3xl text-brand">Related stories</h2>

        {/* Story cards */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {related.map((story) => (
            <StoryCard
              key={story.id}
              to={`/stories/${story.id}`}
              image={story.coverImage}
              category={story.category}
              title={story.title}
              description={story.excerpt}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default RelatedStories;
