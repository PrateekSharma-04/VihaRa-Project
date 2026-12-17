import Breadcrumbs from "../common/Breadcrumbs";
import Button from "../common/Button";
import Container from "../common/Container";
import DemoBadge from "../common/DemoBadge";
import ImageWithFallback from "../common/ImageWithFallback";

const DistrictHero = ({ district }) => {
  const crumbs = [
    { label: "Home", to: "/" },
    { label: "Explore", to: "/explore" },
    { label: district.name },
  ];

  return (
    <section className="relative flex min-h-[500px] h-[70vh] items-end bg-brand">
      {/* Background image */}
      {district.heroImage && (
        <>
          <ImageWithFallback
            src={district.heroImage}
            alt={`${district.name} landscape`}
            name={district.name}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        </>
      )}

      {/* Content */}
      <Container className="relative pb-16 text-white">
        <Breadcrumbs items={crumbs} light className="mb-6" />

        <h1 className="font-serif text-5xl md:text-6xl">{district.name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/90">{district.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button to={`/aiva/chat?district=${district.id}`} variant="light">
            Plan this with AiVa
          </Button>
          {district.isDemo && <DemoBadge />}
        </div>
      </Container>
    </section>
  );
};

export default DistrictHero;
