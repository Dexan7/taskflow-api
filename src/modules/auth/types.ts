export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

export interface Session {
  userId: string;
  expiresAt: number;
}

export interface LoginResult {
  user: SessionUser;
  accessSessionId: string;
  refreshSessionId: string;
  accessSessionTtl: number;
  refreshSessionTtl: number;
}

export interface RefreshResult {
  accessSessionId: string;
  accessSessionTtl: number;
}
