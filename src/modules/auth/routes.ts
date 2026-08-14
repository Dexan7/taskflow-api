import { Router } from "express";

import { login, logout, me, refresh } from "./controller.js";
import { requireAuth } from "./middleware.js";
import { validate } from "../../middlewares/validate.js";
import { loginSchema } from "./schema.js";

export const authRouter = Router();

authRouter.post("/login", validate(loginSchema), login);

authRouter.post("/refresh", refresh);

authRouter.post("/logout", logout);

authRouter.get("/me", requireAuth, me);
