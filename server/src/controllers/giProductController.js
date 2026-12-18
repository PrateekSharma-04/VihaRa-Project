import { listGiProducts } from "../services/giProductService.js";

export const getGiProducts = async (req, res) => {
  res.json(await listGiProducts());
};
