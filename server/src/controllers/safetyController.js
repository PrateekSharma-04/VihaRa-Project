import { listSafetyContacts } from "../services/safetyService.js";

export const getSafetyContacts = async (req, res) => {
  res.json(await listSafetyContacts(res.locals.query));
};
