import crypto from "node:crypto";
import bcrypt from "bcryptjs";

import type {
  LoginResult,
  RefreshResult,
  Session,
  SessionUser,
} from "./types.js";
import { ACCESS_SESSION_TTL, REFRESH_SESSION_TTL } from "./config.js";
import * as authRepository from "./repository.js";

function createSessionId(): string {
  return crypto.randomUUID();
}

function createSession(
  saveSession: (id: string, session: Session) => void,
  userId: string,
  ttl: number,
): string {
  const sessionId = createSessionId();

  saveSession(sessionId, {
    userId,
    expiresAt: Date.now() + ttl,
  });

  return sessionId;
}

function getValidSession(
  getSession: (id: string) => Session | undefined,
  deleteSession: (id: string) => void,
  sessionId?: string,
): Session | null {
  if (!sessionId) {
    return null;
  }

  const session = getSession(sessionId);

  if (!session) {
    return null;
  }

  if (session.expiresAt <= Date.now()) {
    deleteSession(sessionId);
    return null;
  }

  return session;
}

function toSessionUser(user: {
  id: string;
  name: string;
  email: string;
}): SessionUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export async function login(
  email: string,
  password: string,
): Promise<LoginResult | null> {
  const user = await authRepository.findByEmail(email);

  if (!user) {
    return null;
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    return null;
  }

  const accessSessionId = createSession(
    authRepository.saveAccessSession,
    user.id,
    ACCESS_SESSION_TTL,
  );

  const refreshSessionId = createSession(
    authRepository.saveRefreshSession,
    user.id,
    REFRESH_SESSION_TTL,
  );

  return {
    user: toSessionUser(user),
    accessSessionId,
    refreshSessionId,
    accessSessionTtl: ACCESS_SESSION_TTL,
    refreshSessionTtl: REFRESH_SESSION_TTL,
  };
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<SessionUser | null> {
  const existingUser = await authRepository.findByEmail(email);

  if (existingUser) {
    return null;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await authRepository.create(name, email, passwordHash);

  return toSessionUser(user);
}

export async function getCurrentUser(
  accessSessionId?: string,
): Promise<SessionUser | null> {
  const session = getValidSession(
    authRepository.getAccessSession,
    authRepository.deleteAccessSession,
    accessSessionId,
  );

  if (!session) {
    return null;
  }

  const user = await authRepository.findById(session.userId);

  if (!user) {
    return null;
  }

  return toSessionUser(user);
}

export function refreshSession(
  refreshSessionId?: string,
  previousAccessSessionId?: string,
): RefreshResult | null {
  const refreshSession = getValidSession(
    authRepository.getRefreshSession,
    authRepository.deleteRefreshSession,
    refreshSessionId,
  );

  if (!refreshSession) {
    return null;
  }

  if (previousAccessSessionId) {
    authRepository.deleteAccessSession(previousAccessSessionId);
  }

  const accessSessionId = createSession(
    authRepository.saveAccessSession,
    refreshSession.userId,
    ACCESS_SESSION_TTL,
  );

  return {
    accessSessionId,
    accessSessionTtl: ACCESS_SESSION_TTL,
  };
}

export function logout(
  accessSessionId?: string,
  refreshSessionId?: string,
): void {
  if (accessSessionId) {
    authRepository.deleteAccessSession(accessSessionId);
  }

  if (refreshSessionId) {
    authRepository.deleteRefreshSession(refreshSessionId);
  }
}
