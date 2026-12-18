import { listVillages } from "../services/villageService.js";

export const getVillages = async (req, res) => {
  res.json(await listVillages(res.locals.query));
};
