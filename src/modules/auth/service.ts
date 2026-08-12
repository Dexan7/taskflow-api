import crypto from "node:crypto";
import type { LoginResult, Session, SessionUser } from "./types.js";
import { ACCESS_SESSION_TTL, REFRESH_SESSION_TTL } from "./config.js";

const accessSessions = new Map<string, Session>();
const refreshSessions = new Map<string, Session>();

function createSessionId(): string {
  return crypto.randomUUID();
}

function createSession(
  sessions: Map<string, Session>,
  userId: string,
  ttl: number,
): string {
  const sessionId = createSessionId();

  sessions.set(sessionId, {
    userId,
    expiresAt: Date.now() + ttl,
  });

  return sessionId;
}

export function getValidSession(
  sessions: Map<string, Session>,
  sessionId?: string,
): Session | null {
  if (!sessionId) {
    return null;
  }

  const session = sessions.get(sessionId);

  if (!session) {
    return null;
  }

  if (session.expiresAt <= Date.now()) {
    sessions.delete(sessionId);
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
    accessSessions,
    mockUser.id,
    ACCESS_SESSION_TTL,
  );

  const refreshSessionId = createSession(
    refreshSessions,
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
  const session = getValidSession(accessSessions, accessSessionId);

  if (!session) {
    return null;
  }

  return mockUser;
}
