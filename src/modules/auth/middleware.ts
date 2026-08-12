import type { NextFunction, Request, Response } from "express";
import { ACCESS_COOKIE } from "./config.js";
import { getCurrentUser } from "./service.js";

export function requireAuth(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const accessSessionId = request.cookies[ACCESS_COOKIE] as string | undefined;

  const user = getCurrentUser(accessSessionId);

  if (!user) {
    response.status(401).json({
      message: "Unauthorized",
    });

    return;
  }

  request.user = user;

  next();
}
