import useServiceData from "./useServiceData";
import {
  getDistricts,
  getRegions,
  getLandscapes,
} from "../services/placesService";

// Groups districts for the Destinations menus: by region and by landscape
const useDestinationGroups = () => {
  const { data: districts } = useServiceData(getDistricts);
  const { data: regions } = useServiceData(getRegions);
  const { data: landscapes } = useServiceData(getLandscapes);

  const districtList = districts || [];

  const regionGroups = (regions || []).map((region) => ({
    id: region.id,
    name: region.name,
    image: region.image,
    districts: districtList.filter((district) => district.region === region.id),
  }));

  const landscapeGroups = (landscapes || []).map((landscape) => ({
    id: landscape.id,
    name: landscape.name,
    description: landscape.description,
    districts: districtList.filter((district) =>
      district.landscapes.includes(landscape.id)
    ),
  }));

  return { regionGroups, landscapeGroups };
};

export default useDestinationGroups;
