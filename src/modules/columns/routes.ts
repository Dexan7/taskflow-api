import { Router } from "express";

import { validate } from "../../middlewares/validate.js";
import { requireAuth } from "../auth/middleware.js";

import {
  createColumn,
  deleteColumn,
  getColumns,
  reorderColumns,
  updateColumn,
} from "./controller.js";

import {
  createColumnSchema,
  reorderColumnsSchema,
  updateColumnSchema,
} from "./schema.js";

export const columnsRouter = Router();

columnsRouter.use(requireAuth);

columnsRouter.get("/boards/:boardId/columns", getColumns);

columnsRouter.post(
  "/boards/:boardId/columns",
  validate(createColumnSchema),
  createColumn,
);

// ВАЖНО: reorder должен быть раньше /columns/:columnId
columnsRouter.patch(
  "/columns/reorder",
  validate(reorderColumnsSchema),
  reorderColumns,
);

columnsRouter.patch(
  "/columns/:columnId",
  validate(updateColumnSchema),
  updateColumn,
);

columnsRouter.delete("/columns/:columnId", deleteColumn);
