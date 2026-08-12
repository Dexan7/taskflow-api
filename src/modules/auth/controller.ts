import type { Request, Response } from "express";
import { ACCESS_COOKIE, REFRESH_COOKIE, cookieOptions } from "./config.js";
import * as authService from "./service.js";

export function login(request: Request, response: Response) {
  const { email, password } = request.body as {
    email?: string;
    password?: string;
  };

  if (!email || !password) {
    response.status(400).json({
      message: "Email and password are required",
    });
    return;
  }

  const result = authService.login(email, password);

  response.cookie(ACCESS_COOKIE, result.accessSessionId, {
    ...cookieOptions,
    maxAge: result.accessSessionTtl,
  });

  response.cookie(REFRESH_COOKIE, result.refreshSessionId, {
    ...cookieOptions,
    maxAge: result.refreshSessionTtl,
  });

  response.json({
    user: result.user,
  });
}

export function me(request: Request, response: Response) {
  response.json({
    user: request.user,
  });
}
