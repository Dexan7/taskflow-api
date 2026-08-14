import { env } from "../../config/env.js";

export const ACCESS_COOKIE = "taskflow_access";
export const REFRESH_COOKIE = "taskflow_refresh";

export const ACCESS_SESSION_TTL = 15 * 60 * 1000;
export const REFRESH_SESSION_TTL = 7 * 24 * 60 * 60 * 1000;

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: env.nodeEnv === "production",
} as const;
