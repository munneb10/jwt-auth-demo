
export interface User {
  id: string;
  email: string;
  passwordHash: string;
}

export interface RefreshTokenRecord {
  token: string;
  userId: string;
}

const db = {
  users: [] as User[],
  refreshTokens: [] as RefreshTokenRecord[],
};

export default db;
