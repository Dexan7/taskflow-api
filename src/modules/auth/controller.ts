import type { Request, Response } from "express";

import { ACCESS_COOKIE, REFRESH_COOKIE } from "./config.js";
import * as authService from "./service.js";

type LoginBody = {
  email: string;
  password: string;
};

export async function login(
  request: Request<unknown, unknown, LoginBody>,
  response: Response,
) {
  const { email, password } = request.body;

  const result = await authService.login(email, password);

  if (!result) {
    response.status(401).json({
      message: "Invalid email or password",
    });

    return;
  }

  response.cookie(ACCESS_COOKIE, result.accessSessionId, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: result.accessSessionTtl,
  });

  response.cookie(REFRESH_COOKIE, result.refreshSessionId, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: result.refreshSessionTtl,
  });

  response.json({
    user: result.user,
  });
}

export async function register(
  request: Request,
  response: Response,
): Promise<void> {
  const { name, email, password } = request.body;

  const result = await authService.register(name, email, password);

  if (!result) {
    response.status(409).json({
      message: "Email already exists",
    });

    return;
  }

  response.status(201).json({
    user: result,
  });
}

export async function me(request: Request, response: Response) {
  response.json({
    user: request.user,
  });
}

export async function refresh(request: Request, response: Response) {
  const refreshSessionId = request.cookies?.[REFRESH_COOKIE];

  const previousAccessSessionId = request.cookies?.[ACCESS_COOKIE];

  const result = await authService.refreshSession(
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
    sameSite: "strict",
    maxAge: result.accessSessionTtl,
  });

  response.sendStatus(204);
}

export async function logout(request: Request, response: Response) {
  const accessSessionId = request.cookies?.[ACCESS_COOKIE];

  const refreshSessionId = request.cookies?.[REFRESH_COOKIE];

  await authService.logout(accessSessionId, refreshSessionId);

  response.clearCookie(ACCESS_COOKIE);
  response.clearCookie(REFRESH_COOKIE);

  response.sendStatus(204);
}
