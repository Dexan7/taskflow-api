import { Router } from "express";
import { login, logout, me, refresh } from "./controller.js";
import { requireAuth } from "./middleware.js";
export const authRouter = Router();

authRouter.post("/login", login);

authRouter.get("/me", requireAuth, me);

authRouter.post("/refresh", refresh);

authRouter.post("/logout", logout);
