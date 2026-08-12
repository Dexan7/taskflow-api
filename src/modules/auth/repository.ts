import type { Session } from "./types.js";

const accessSessions = new Map<string, Session>();
const refreshSessions = new Map<string, Session>();

export function saveAccessSession(id: string, session: Session) {
  accessSessions.set(id, session);
}

export function saveRefreshSession(id: string, session: Session) {
  refreshSessions.set(id, session);
}

export function getAccessSession(id: string): Session | undefined {
  return accessSessions.get(id);
}

export function getRefreshSession(id: string): Session | undefined {
  return refreshSessions.get(id);
}

export function deleteAccessSession(id: string) {
  accessSessions.delete(id);
}

export function deleteRefreshSession(id: string) {
  refreshSessions.delete(id);
}
