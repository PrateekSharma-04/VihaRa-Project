import { findPlace, listPlaces } from "../services/placeService.js";
import { found } from "../utils/found.js";

export const getPlaces = async (req, res) => {
  res.json(await listPlaces(res.locals.query));
};

export const getPlace = async (req, res) => {
  res.json(found(await findPlace(res.locals.params.id), "Place"));
};
