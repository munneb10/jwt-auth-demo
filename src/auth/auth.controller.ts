
import { Router, Request, Response } from "express";
import { createUser } from "../users/users.service";
import { authMiddleware } from "./auth.middleware";
import {
  login,
  refreshTokens,
  logout,
  getUserProfile,
} from "./auth.service";
import { AuthenticatedRequest } from "./auth.middleware";

const router = Router();

/**
 * POST /register
 * body: { email, password }
 */
router.post("/register", async (req: Request, res: Response) => {
  const { email, password } = req.body as {
    email?: string;
    password?: string;
  };

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const user = await createUser(email, password);
    return res.status(201).json({
      message: "User registered",
      user: { id: user.id, email: user.email },
    });
  } catch (err: any) {
    return res.status(400).json({ error: err.message || "Registration failed" });
  }
});

/**
 * POST /login
 * body: { email, password }
 */
router.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body as {
    email?: string;
    password?: string;
  };

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const result = await login(email, password);
    return res.json(result);
  } catch (err: any) {
    return res.status(401).json({ error: err.message || "Login failed" });
  }
});

/**
 * POST /refresh
 * body: { refreshToken }
 */
router.post("/refresh", (req: Request, res: Response) => {
  const { refreshToken } = req.body as { refreshToken?: string };

  if (!refreshToken) {
    return res.status(400).json({ error: "refreshToken is required" });
  }

  try {
    const result = refreshTokens(refreshToken);
    return res.json(result);
  } catch (err: any) {
    return res.status(401).json({ error: err.message || "Token refresh failed" });
  }
});

/**
 * POST /logout
 * body: { refreshToken }
 */
router.post("/logout", (req: Request, res: Response) => {
  const { refreshToken } = req.body as { refreshToken?: string };

  if (!refreshToken) {
    return res.status(400).json({ error: "refreshToken is required" });
  }

  const result = logout(refreshToken);
  if (!result.success) {
    return res
      .status(400)
      .json({ error: "Refresh token not found or already invalidated" });
  }

  return res.json({ message: "Logged out" });
});


router.get(
  "/me",
  authMiddleware,
  (req: AuthenticatedRequest, res: Response) => {
    try {
      const profile = getUserProfile(req.user!.id);
      return res.json({ user: profile });
    } catch (err: any) {
      return res.status(404).json({ error: err.message || "User not found" });
    }
  }
);


export default router;
