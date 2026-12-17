import { useParams } from "react-router-dom";
import DistrictHero from "../components/district/DistrictHero";
import DistrictOverview from "../components/district/DistrictOverview";
import DistrictCulture from "../components/district/DistrictCulture";
import DistrictPlaces from "../components/district/DistrictPlaces";
import DistrictTips from "../components/district/DistrictTips";
import NearbyDistricts from "../components/district/NearbyDistricts";
import NotFound from "./NotFound";
import useServiceData from "../hooks/useServiceData";
import { getDistrictById } from "../services/placesService";

const District = () => {
  const { districtId } = useParams();
  const { data: district, loading } = useServiceData(getDistrictById, districtId);

  // Waiting for data
  if (loading) {
    return <div className="min-h-screen bg-cream" aria-busy="true" />;
  }

  // Unknown district
  if (!district) return <NotFound />;

  return (
    <>
      <title>{`${district.name} | VihaRa`}</title>
      <meta name="description" content={district.tagline} />

      <DistrictHero district={district} />
      <DistrictOverview district={district} />
      <DistrictCulture district={district} />
      <DistrictPlaces district={district} />
      <DistrictTips district={district} />
      <NearbyDistricts district={district} />
    </>
  );
};

export default District;
