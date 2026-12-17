import Hero from "../components/home/Hero";
import BeyondSection from "../components/home/BeyondSection";
import AiVaSection from "../components/home/AiVaSection";
import ExploreHimachal from "../components/home/ExploreHimachal";
import Purpose from "../components/home/Purpose";

function Home() {
  return (
    <>
      <title>VihaRa | Rural tourism in Himachal Pradesh</title>
      <meta
        name="description"
        content="Discover offbeat villages, valleys and traditions across Himachal Pradesh with AiVa, your travel companion."
      />

      <Hero />
      <BeyondSection />
      <AiVaSection />
      <ExploreHimachal />
      <Purpose />
    </>
  );
}

export default Home;