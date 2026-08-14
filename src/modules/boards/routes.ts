import { Router } from "express";

import {
  createBoard,
  getBoards,
  updateBoard,
  deleteBoard,
} from "./controller.js";
import { requireAuth } from "../auth/middleware.js";

export const boardsRouter = Router();

boardsRouter.use(requireAuth);

boardsRouter.get("/projects/:projectId/boards", getBoards);
boardsRouter.post("/projects/:projectId/boards", createBoard);
boardsRouter.patch("/boards/:boardId", updateBoard);
boardsRouter.delete("/boards/:boardId", deleteBoard);
