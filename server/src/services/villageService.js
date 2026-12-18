import { Village } from "../models/Village.js";
import { paginate } from "../utils/pagination.js";
import { toVillage } from "../utils/toPublic.js";

// Internal rows never leave this service
export const listVillages = async ({ district, page, limit }) => {
  const filter = { visibility: "public" };
  if (district) filter.districtId = district;

  const { rows, ...paging } = await paginate(Village, filter, { page, limit }, { order: 1, id: 1 });
  return { data: rows.map(toVillage), ...paging };
};
