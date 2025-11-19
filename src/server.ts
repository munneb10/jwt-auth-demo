
import "dotenv/config";
import express from "express";
import authRouter from "./auth/auth.controller";
import { authMiddleware } from "./auth/auth.middleware";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Healthcheck
app.get("/", (_req, res) => {
  res.json({ message: "JWT Auth Demo API is running" });
});

// Auth routes (register, login, refresh, logout, me)
app.use("/auth", authRouter);

// Example of a protected route separate from /auth
app.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You accessed a protected route!",
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
