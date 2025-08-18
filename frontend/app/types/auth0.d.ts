export interface User {
  nickname?: string;
  name?: string;
  picture?: string;
  sub: string; // Unique identifier for the user in Auth0
}

export interface TokenSet {
  accessToken: string;
  idToken?: string;
  scope?: string;
  expiresAt: number;
}

export interface Internal {
  sid: string; // Session ID
  createdAt: number;
}

export interface Session {
  user: User;
  tokenSet: TokenSet;
  internal: Internal;
  exp?: number;
}
