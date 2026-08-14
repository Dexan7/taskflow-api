import { Router } from "express";

import { requireAuth } from "../auth/middleware.js";

import {
  createColumn,
  deleteColumn,
  getColumns,
  updateColumn,
} from "./controller.js";

export const columnsRouter = Router();

columnsRouter.use(requireAuth);

columnsRouter.get("/boards/:boardId/columns", getColumns);
columnsRouter.post("/boards/:boardId/columns", createColumn);

columnsRouter.patch("/columns/:columnId", updateColumn);
columnsRouter.delete("/columns/:columnId", deleteColumn);
