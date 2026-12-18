import { searchDistricts } from "../services/searchService.js";

export const getSearchResults = async (req, res) => {
  res.json(await searchDistricts(res.locals.query.q));
};
