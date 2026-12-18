import { GiProduct } from "../models/GiProduct.js";
import { toGiProduct } from "../utils/toPublic.js";

export const listGiProducts = async () => {
  const products = await GiProduct.find().sort({ order: 1, id: 1 }).lean();
  return products.map(toGiProduct);
};
