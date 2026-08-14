import express from "express";
import { healthRouter } from "./routes/health.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { env } from "./config/env.js";
import { authRouter } from "./modules/auth/routes";
import { API_PREFIX } from "./config/constants";
import { projectsRouter } from "./modules/projects/routes.js";
import { boardsRouter } from "./modules/boards/routes";
import { columnsRouter } from "./modules/columns/routes";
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

  app.use(errorHandler);

  app.use(`${API_PREFIX}/auth`, authRouter);
  app.use("/api/projects", projectsRouter);
  app.use("/api", boardsRouter);
  app.use("/api", columnsRouter);
  app.use("/api", tasksRouter);
  return app;
}
