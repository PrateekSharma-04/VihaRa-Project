import { districts } from "../data/districts";
import { regions, landscapes, mapPositions } from "../data/regions";
import { interests } from "../data/interests";
import { travelInfo } from "../data/travelInfo";

export const getDistricts = async () => {
  return districts;
};

export const getDistrictById = async (id) => {
  return districts.find((district) => district.id === id) || null;
};

export const getRegions = async () => {
  return regions;
};

export const getLandscapes = async () => {
  return landscapes;
};

export const getMapPositions = async () => {
  return mapPositions;
};

export const getDistrictsByRegion = async (regionId) => {
  return districts.filter((district) => district.region === regionId);
};

export const getDistrictsByLandscape = async (landscapeId) => {
  return districts.filter((district) => district.landscapes.includes(landscapeId));
};

export const getInterests = async () => {
  return interests;
};

export const getDistrictsByInterest = async (interestId) => {
  const interest = interests.find((item) => item.id === interestId);
  if (!interest) return [];

  return districts.filter((district) => interest.districtIds.includes(district.id));
};

export const getTravelInfo = async () => {
  return travelInfo;
};

// Matches district names, taglines and place names
export const searchPlaces = async (query) => {
  const text = (query || "").trim().toLowerCase();
  if (!text) return districts;

  return districts
    .map((district) => {
      const matchedPlaces = district.places.filter(
        (place) =>
          place.name.toLowerCase().includes(text) ||
          place.description.toLowerCase().includes(text)
      );
      const districtMatches =
        district.name.toLowerCase().includes(text) ||
        district.tagline.toLowerCase().includes(text);

      return { district, matchedPlaces, districtMatches };
    })
    .filter((result) => result.districtMatches || result.matchedPlaces.length > 0)
    .map((result) => ({ ...result.district, matchedPlaces: result.matchedPlaces }));
};
