
import jwt, { JwtPayload } from "jsonwebtoken";

const ACCESS_SECRET = process.env.ACCESS_SECRET || "dev-access-secret";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "dev-refresh-secret";

export interface JwtUserPayload extends JwtPayload {
  userId: string;
}

export function generateAccessToken(userId: string): string {
return jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: "2m" });
}

export function generateRefreshToken(userId: string): string {
  return jwt.sign({ userId }, REFRESH_SECRET, { expiresIn: "4m" });
}

export function verifyAccessToken(token: string): JwtUserPayload {
  const decoded = jwt.verify(token, ACCESS_SECRET);
  if (typeof decoded === "string" || !("userId" in decoded)) {
    throw new Error("Invalid token payload");
  }
  return decoded as JwtUserPayload;
}

export function verifyRefreshToken(token: string): JwtUserPayload {
  const decoded = jwt.verify(token, REFRESH_SECRET);
  if (typeof decoded === "string" || !("userId" in decoded)) {
    throw new Error("Invalid token payload");
  }
  return decoded as JwtUserPayload;
}
