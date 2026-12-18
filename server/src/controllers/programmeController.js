import { listProgrammes } from "../services/programmeService.js";

export const getProgrammes = async (req, res) => {
  res.json(await listProgrammes(res.locals.query));
};
