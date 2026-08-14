import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import { healthRouter } from "./routes/health.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { env } from "./config/env.js";
import { API_PREFIX } from "./config/constants.js";

import { authRouter } from "./modules/auth/routes.js";
import { projectsRouter } from "./modules/projects/routes.js";
import { boardsRouter } from "./modules/boards/routes.js";
import { columnsRouter } from "./modules/columns/routes.js";
import { tasksRouter } from "./modules/tasks/routes.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.frontendOrigin,
      credentials: true,
    }),
  );

  app.use(express.json());
  app.use(cookieParser());

  app.use(healthRouter);

  app.use(`${API_PREFIX}/auth`, authRouter);
  app.use("/api/projects", projectsRouter);
  app.use("/api", boardsRouter);
  app.use("/api", columnsRouter);
  app.use("/api", tasksRouter);

  app.use(errorHandler);

  return app;
}
