import Container from "../common/Container";
import ImageWithFallback from "../common/ImageWithFallback";

const DistrictPlaces = ({ district }) => {
  return (
    <section className="bg-cream py-16 md:py-20">
      <Container>
        <h2 className="font-serif text-3xl text-brand md:text-4xl">Places to visit</h2>

        {/* Place cards */}
        <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {district.places.map((place) => (
            <li
              key={place.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <ImageWithFallback
                src={place.image}
                alt={place.name}
                name={place.name}
                width={400}
                height={240}
                className="aspect-[5/3] w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-serif text-xl text-brand">{place.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {place.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default DistrictPlaces;
