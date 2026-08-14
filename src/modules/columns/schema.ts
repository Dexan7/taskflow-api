import { z } from "zod";

export const createColumnSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Column name is required")
    .max(100, "Column name is too long"),
});

export const updateColumnSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Column name is required")
    .max(100, "Column name is too long"),
});
