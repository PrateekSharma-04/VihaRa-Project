import StoryCard from "../ui/StoryCard";
import useServiceData from "../../hooks/useServiceData";
import { getStories } from "../../services/storiesService";

const StoriesSection = () => {
  const { data: stories } = useServiceData(getStories);

  return (
    <section className="bg-cream py-24">

      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="sr-only">All stories</h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {(stories || []).map((story) => (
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

      </div>

    </section>
  );
};

export default StoriesSection;
