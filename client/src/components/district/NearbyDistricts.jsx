import Container from "../common/Container";
import DistrictCard from "../explore/DistrictCard";
import useServiceData from "../../hooks/useServiceData";
import { getDistrictsByRegion } from "../../services/placesService";

const NearbyDistricts = ({ district }) => {
  const { data } = useServiceData(getDistrictsByRegion, district.region);
  const nearby = (data || []).filter((item) => item.id !== district.id);

  if (nearby.length === 0) return null;

  return (
    <section className="bg-cream py-16 md:py-20">
      <Container>
        <h2 className="font-serif text-3xl text-brand md:text-4xl">Nearby districts</h2>

        {/* District cards */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {nearby.map((item) => (
            <DistrictCard key={item.id} district={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default NearbyDistricts;
