import { z } from "zod";

export const pageFields = {
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
};

// One page of a query, with the total number of matches
export const paginate = async (model, filter, { page, limit }, sort) => {
  const [rows, total] = await Promise.all([
    model.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    model.countDocuments(filter),
  ]);

  return { rows, page, limit, total };
};
