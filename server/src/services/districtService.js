import { District } from "../models/District.js";
import { Place } from "../models/Place.js";
import { toDistrict } from "../utils/toPublic.js";

const placesOf = (filter) => Place.find(filter).sort({ order: 1, id: 1 }).lean();

export const listDistricts = async () => {
  const [districts, places] = await Promise.all([
    District.find().sort({ order: 1, id: 1 }).lean(),
    placesOf({}),
  ]);

  return districts.map((district) =>
    toDistrict(district, places.filter((place) => place.districtId === district.id))
  );
};

export const findDistrict = async (id) => {
  const district = await District.findOne({ id }).lean();
  return district && toDistrict(district, await placesOf({ districtId: id }));
};
