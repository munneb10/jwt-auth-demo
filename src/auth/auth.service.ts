
import bcrypt from "bcryptjs";
import db from "../db/database";
import { findUserByEmail, findUserById } from "../users/users.service";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "./tokens";

export async function login(email: string, password: string) {
  const user = findUserByEmail(email);
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    throw new Error("Invalid credentials");
  }

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  db.refreshTokens.push({ token: refreshToken, userId: user.id });

  return {
    accessToken,
    refreshToken,
    user: { id: user.id, email: user.email },
  };
}

export function refreshTokens(oldRefreshToken: string) {
  const stored = db.refreshTokens.find((t) => t.token === oldRefreshToken);
  if (!stored) {
    throw new Error("Refresh token not found or already invalidated");
  }

  const payload = verifyRefreshToken(oldRefreshToken);

  // rotate: remove old, add new
  db.refreshTokens = db.refreshTokens.filter((t) => t.token !== oldRefreshToken);

  const newAccessToken = generateAccessToken(payload.userId);
  const newRefreshToken = generateRefreshToken(payload.userId);

  db.refreshTokens.push({
    token: newRefreshToken,
    userId: payload.userId,
  });

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
}

export function logout(refreshToken: string) {
  const before = db.refreshTokens.length;
  db.refreshTokens = db.refreshTokens.filter((t) => t.token !== refreshToken);
  const after = db.refreshTokens.length;

  const removed = before !== after;
  return { success: removed };
}

export function getUserProfile(userId: string) {
  const user = findUserById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  return { id: user.id, email: user.email };
}
