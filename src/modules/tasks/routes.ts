import { Router } from "express";

import { validate } from "../../middlewares/validate.js";
import { requireAuth } from "../auth/middleware.js";

import {
  createTask,
  deleteTask,
  getTasks,
  reorderTasks,
  updateTask,
} from "./controller.js";

import {
  createTaskSchema,
  reorderTasksSchema,
  updateTaskSchema,
} from "./schema.js";

export const tasksRouter = Router();

tasksRouter.use(requireAuth);

tasksRouter.get("/columns/:columnId/tasks", getTasks);

tasksRouter.post(
  "/columns/:columnId/tasks",
  validate(createTaskSchema),
  createTask,
);

tasksRouter.patch("/tasks/reorder", validate(reorderTasksSchema), reorderTasks);

tasksRouter.patch("/tasks/:taskId", validate(updateTaskSchema), updateTask);

tasksRouter.delete("/tasks/:taskId", deleteTask);
