import { Programme } from "../models/Programme.js";
import { toProgramme } from "../utils/toPublic.js";

export const listProgrammes = async ({ district }) => {
  const filter = district ? { districtId: district } : {};
  const programmes = await Programme.find(filter).sort({ order: 1, id: 1 }).lean();
  return programmes.map(toProgramme);
};
