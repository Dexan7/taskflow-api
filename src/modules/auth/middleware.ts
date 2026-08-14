import type { NextFunction, Request, Response } from "express";

import { ACCESS_COOKIE } from "./config.js";
import * as authService from "./service.js";

export async function requireAuth(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const accessSessionId = request.cookies?.[ACCESS_COOKIE];

  const user = await authService.getCurrentUser(accessSessionId);

  if (!user) {
    response.status(401).json({
      message: "Unauthorized",
    });
    return;
  }

  request.user = user;

  next();
}
