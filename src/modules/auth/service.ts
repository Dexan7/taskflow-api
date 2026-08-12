import crypto from "node:crypto";
import type {
  LoginResult,
  RefreshResult,
  Session,
  SessionUser,
} from "./types.js";
import { ACCESS_SESSION_TTL, REFRESH_SESSION_TTL } from "./config.js";
import * as sessionRepository from "./repository.js";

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

const mockUser: SessionUser = {
  id: "user-1",
  name: "Dmytro",
  email: "test@example.com",
};

export function login(email: string, _password: string): LoginResult {
  const accessSessionId = createSession(
    sessionRepository.saveAccessSession,
    mockUser.id,
    ACCESS_SESSION_TTL,
  );

  const refreshSessionId = createSession(
    sessionRepository.saveRefreshSession,
    mockUser.id,
    REFRESH_SESSION_TTL,
  );

  return {
    user: {
      ...mockUser,
      email,
    },
    accessSessionId,
    refreshSessionId,
    accessSessionTtl: ACCESS_SESSION_TTL,
    refreshSessionTtl: REFRESH_SESSION_TTL,
  };
}

export function getCurrentUser(accessSessionId?: string): SessionUser | null {
  const session = getValidSession(
    sessionRepository.getAccessSession,
    sessionRepository.deleteAccessSession,
    accessSessionId,
  );

  if (!session) {
    return null;
  }

  return mockUser;
}

export function refreshSession(
  refreshSessionId?: string,
  previousAccessSessionId?: string,
): RefreshResult | null {
  const refreshSession = getValidSession(
    sessionRepository.getRefreshSession,
    sessionRepository.deleteRefreshSession,
    refreshSessionId,
  );

  if (!refreshSession) {
    return null;
  }

  if (previousAccessSessionId) {
    sessionRepository.deleteAccessSession(previousAccessSessionId);
  }

  const accessSessionId = createSession(
    sessionRepository.saveAccessSession,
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
    sessionRepository.deleteAccessSession(accessSessionId);
  }

  if (refreshSessionId) {
    sessionRepository.deleteRefreshSession(refreshSessionId);
  }
}
