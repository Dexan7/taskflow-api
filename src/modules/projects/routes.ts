import { Router } from "express";
import {
  createProject,
  getProjects,
  updateProject,
  deleteProject,
} from "./controller.js";
import { requireAuth } from "../auth/middleware.js";

export const projectsRouter = Router();

projectsRouter.use(requireAuth);

projectsRouter.get("/", getProjects);

projectsRouter.post("/", createProject);

projectsRouter.patch("/:projectId", updateProject);

projectsRouter.delete("/:projectId", deleteProject);
