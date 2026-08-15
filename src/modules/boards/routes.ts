import { Router } from "express";

import { validate } from "../../middlewares/validate.js";
import { requireAuth } from "../auth/middleware.js";

import {
  createBoard,
  deleteBoard,
  getBoard,
  getBoards,
  updateBoard,
} from "./controller.js";

import { createBoardSchema, updateBoardSchema } from "./schema.js";

export const boardsRouter = Router();

boardsRouter.use(requireAuth);

boardsRouter.get("/projects/:projectId/boards", getBoards);

boardsRouter.post(
  "/projects/:projectId/boards",
  validate(createBoardSchema),
  createBoard,
);

boardsRouter.get("/boards/:boardId", getBoard);

boardsRouter.patch(
  "/boards/:boardId",
  validate(updateBoardSchema),
  updateBoard,
);

boardsRouter.delete("/boards/:boardId", deleteBoard);
