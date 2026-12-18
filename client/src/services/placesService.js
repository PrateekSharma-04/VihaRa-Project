import { districts } from "../data/districts";
import { regions, landscapes, mapPositions } from "../data/regions";
import { interests } from "../data/interests";
import { travelInfo } from "../data/travelInfo";
import { imageUrl } from "../utils/imageMap";
import { loadContent } from "./loadContent";

// Turns image keys from the API into file URLs
const withImages = (district) => {
  const result = {
    ...district,
    heroImage: imageUrl(district.heroImage),
    places: district.places.map((place) => ({ ...place, image: imageUrl(place.image) })),
  };

  if (district.matchedPlaces) {
    result.matchedPlaces = district.matchedPlaces.map((place) => ({
      ...place,
      image: imageUrl(place.image),
    }));
  }

  return result;
};

export const getDistricts = async () => {
  return loadContent(
    "/districts",
    (list) => list.map(withImages),
    () => districts
  );
};

export const getDistrictById = async (id) => {
  if (!id) return null;

  return loadContent(
    `/districts/${encodeURIComponent(id)}`,
    withImages,
    () => districts.find((district) => district.id === id) || null
  );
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
  return (await getDistricts()).filter((district) => district.region === regionId);
};

export const getDistrictsByLandscape = async (landscapeId) => {
  return (await getDistricts()).filter((district) => district.landscapes.includes(landscapeId));
};

export const getInterests = async () => {
  return interests;
};

export const getDistrictsByInterest = async (interestId) => {
  const interest = interests.find((item) => item.id === interestId);
  if (!interest) return [];

  return (await getDistricts()).filter((district) => interest.districtIds.includes(district.id));
};

export const getTravelInfo = async () => {
  return travelInfo;
};

// Matches district names, taglines and place names
const searchLocal = (text) => {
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

export const searchPlaces = async (query) => {
  const text = (query || "").trim().toLowerCase();
  if (!text) return getDistricts();

  return loadContent(
    `/search?q=${encodeURIComponent(text)}`,
    (list) => list.map(withImages),
    () => searchLocal(text)
  );
};
