import StoriesHero from "../components/stories/StoriesHero";
import StoriesSection from "../components/stories/StoriesSection";

const Stories = () => {
  return (
    <>
      <title>Stories from Himachal | VihaRa</title>
      <meta
        name="description"
        content="Real journeys, hidden villages and mountain experiences from Himachal Pradesh."
      />

      <StoriesHero />
      <StoriesSection />
    </>
  );
};

export default Stories;