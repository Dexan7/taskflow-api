import { prisma } from "../../db/prisma.js";

import type { Session, User } from "./types.js";

const accessSessions = new Map<string, Session>();
const refreshSessions = new Map<string, Session>();

export async function findById(id: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: {
      id,
    },
  });
}

export async function findByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: {
      email,
    },
  });
}

export async function create(
  name: string,
  email: string,
  password: string,
): Promise<User> {
  return prisma.user.create({
    data: {
      name,
      email,
      password,
    },
  });
}

export function saveAccessSession(sessionId: string, session: Session): void {
  accessSessions.set(sessionId, session);
}

export function getAccessSession(sessionId: string): Session | undefined {
  return accessSessions.get(sessionId);
}

export function deleteAccessSession(sessionId: string): void {
  accessSessions.delete(sessionId);
}

export function saveRefreshSession(sessionId: string, session: Session): void {
  refreshSessions.set(sessionId, session);
}

export function getRefreshSession(sessionId: string): Session | undefined {
  return refreshSessions.get(sessionId);
}

export function deleteRefreshSession(sessionId: string): void {
  refreshSessions.delete(sessionId);
}
