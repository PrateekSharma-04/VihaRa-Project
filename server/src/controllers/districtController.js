import { findDistrict, listDistricts } from "../services/districtService.js";
import { found } from "../utils/found.js";

export const getDistricts = async (req, res) => {
  res.json(await listDistricts());
};

export const getDistrict = async (req, res) => {
  res.json(found(await findDistrict(res.locals.params.id), "District"));
};
