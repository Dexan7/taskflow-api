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

export const reorderColumnsSchema = z.object({
  columns: z.array(
    z.object({
      id: z.string().min(1, "Column id is required"),
      order: z.number().int().min(0),
    }),
  ),
});
