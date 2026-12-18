import { District } from "../models/District.js";
import { Place } from "../models/Place.js";
import { escapeRegex } from "../utils/escapeRegex.js";
import { toDistrictPlace } from "../utils/toPublic.js";
import { listDistricts } from "./districtService.js";

// Same rules as searchPlaces on the website: district name and tagline,
// place name and description
export const searchDistricts = async (text) => {
  const districts = await listDistricts();
  if (!text) return districts;

  const pattern = new RegExp(escapeRegex(text), "i");
  const [places, matches] = await Promise.all([
    Place.find({ $or: [{ name: pattern }, { description: pattern }] }).sort({ order: 1, id: 1 }).lean(),
    District.find({ $or: [{ name: pattern }, { tagline: pattern }] }, { id: 1 }).lean(),
  ]);
  const matchedIds = new Set(matches.map((district) => district.id));

  return districts
    .map((district) => ({
      ...district,
      matchedPlaces: places.filter((place) => place.districtId === district.id).map(toDistrictPlace),
    }))
    .filter((district) => matchedIds.has(district.id) || district.matchedPlaces.length > 0);
};
