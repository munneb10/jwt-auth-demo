
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";
import db, { User } from "../db/database";

export async function createUser(email: string, password: string): Promise<User> {
  const existing = db.users.find((u) => u.email === email);
  if (existing) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user: User = {
    id: randomUUID(),
    email,
    passwordHash,
  };

  db.users.push(user);
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  return db.users.find((u) => u.email === email);
}

export function findUserById(id: string): User | undefined {
  return db.users.find((u) => u.id === id);
}
