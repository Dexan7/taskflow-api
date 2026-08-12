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

export function refresh(request: Request, response: Response) {
  const refreshSessionId = request.cookies[REFRESH_COOKIE] as
    string | undefined;
  const previousAccessSessionId = request.cookies[ACCESS_COOKIE] as
    string | undefined;

  const result = authService.refreshSession(
    refreshSessionId,
    previousAccessSessionId,
  );

  if (!result) {
    response.status(401).json({
      message: "Session expired",
    });
    return;
  }

  response.cookie(ACCESS_COOKIE, result.accessSessionId, {
    ...cookieOptions,
    maxAge: result.accessSessionTtl,
  });

  response.sendStatus(204);
}

export function logout(request: Request, response: Response) {
  const accessSessionId = request.cookies[ACCESS_COOKIE] as string | undefined;
  const refreshSessionId = request.cookies[REFRESH_COOKIE] as
    string | undefined;

  authService.logout(accessSessionId, refreshSessionId);

  response.clearCookie(ACCESS_COOKIE, cookieOptions);
  response.clearCookie(REFRESH_COOKIE, cookieOptions);

  response.sendStatus(204);
}
