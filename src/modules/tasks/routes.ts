import { Router } from "express";

import { requireAuth } from "../auth/middleware.js";

import { createTask, deleteTask, getTasks, updateTask } from "./controller.js";

export const tasksRouter = Router();

tasksRouter.use(requireAuth);

tasksRouter.get("/columns/:columnId/tasks", getTasks);
tasksRouter.post("/columns/:columnId/tasks", createTask);

tasksRouter.patch("/tasks/:taskId", updateTask);
tasksRouter.delete("/tasks/:taskId", deleteTask);
