import { Router } from "express";

import { validate } from "../../middlewares/validate.js";
import { requireAuth } from "../auth/middleware.js";

import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
} from "./controller.js";
import { createProjectSchema, updateProjectSchema } from "./schema.js";

export const projectsRouter = Router();

projectsRouter.use(requireAuth);

projectsRouter.get("/", getProjects);

projectsRouter.post("/", validate(createProjectSchema), createProject);

projectsRouter.patch(
  "/:projectId",
  validate(updateProjectSchema),
  updateProject,
);

projectsRouter.delete("/:projectId", deleteProject);
