import { Place } from "../models/Place.js";
import { escapeRegex } from "../utils/escapeRegex.js";
import { paginate } from "../utils/pagination.js";
import { toPlace } from "../utils/toPublic.js";

export const listPlaces = async ({ district, q, page, limit }) => {
  const filter = {};
  if (district) filter.districtId = district;
  if (q) {
    const pattern = new RegExp(escapeRegex(q), "i");
    filter.$or = [{ name: pattern }, { description: pattern }];
  }

  const { rows, ...paging } = await paginate(Place, filter, { page, limit }, {
    districtId: 1,
    order: 1,
    id: 1,
  });
  return { data: rows.map(toPlace), ...paging };
};

export const findPlace = async (id) => {
  const place = await Place.findOne({ id }).lean();
  return place && toPlace(place);
};
