import type { Request, Response } from "express";

import * as authService from "./service.js";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "./config.js";

export async function login(request: Request, response: Response) {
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

  const result = await authService.login(email, password);

  if (!result) {
    response.status(401).json({
      message: "Invalid credentials",
    });
    return;
  }

  response.cookie(ACCESS_COOKIE, result.accessSessionId, {
    httpOnly: true,
    maxAge: result.accessSessionTtl,
  });

  response.cookie(REFRESH_COOKIE, result.refreshSessionId, {
    httpOnly: true,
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

export function refresh(request: Request, response: Response) {
  const refreshSessionId = request.cookies?.[REFRESH_COOKIE];
  const previousAccessSessionId = request.cookies?.[ACCESS_COOKIE];

  const result = authService.refreshSession(
    refreshSessionId,
    previousAccessSessionId,
  );

  if (!result) {
    response.status(401).json({
      message: "Invalid refresh session",
    });
    return;
  }

  response.cookie(ACCESS_COOKIE, result.accessSessionId, {
    httpOnly: true,
    maxAge: result.accessSessionTtl,
  });

  response.status(204).send();
}

export function logout(request: Request, response: Response) {
  const accessSessionId = request.cookies?.[ACCESS_COOKIE];
  const refreshSessionId = request.cookies?.[REFRESH_COOKIE];

  authService.logout(accessSessionId, refreshSessionId);

  response.clearCookie(ACCESS_COOKIE);
  response.clearCookie(REFRESH_COOKIE);

  response.status(204).send();
}
