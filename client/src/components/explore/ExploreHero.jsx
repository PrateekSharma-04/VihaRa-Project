import Container from "../common/Container";
import DemoBadge from "../common/DemoBadge";

const ExploreHero = () => {
  return (
    <section className="bg-brand pt-36 pb-16 text-white md:pb-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-serif text-4xl md:text-6xl">Explore Himachal</h1>
          <p className="mt-4 text-lg text-white/80">
            Find villages, valleys and traditions across all 12 districts, by place,
            by interest or by how you want to travel.
          </p>
          <DemoBadge className="mt-6" />
        </div>
      </Container>
    </section>
  );
};

export default ExploreHero;
