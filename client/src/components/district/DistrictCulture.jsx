import Container from "../common/Container";

const DistrictCulture = ({ district }) => {
  return (
    <section className="bg-white py-16 md:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl text-brand md:text-4xl">
            {district.culture.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-700">
            {district.culture.content}
          </p>
        </div>
      </Container>
    </section>
  );
};

export default DistrictCulture;
