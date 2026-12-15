import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import watchlistRoutes from "./routes/watchlistRoutes.js";
import { protect, authorize } from "./middleware/authMiddleware.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(cookieParser());
  app.use(logger);

  app.get("/", (req, res) => {
    res.send("Chalchitra Hub backend is running");
  });

  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      service: "chalchitra-hub-api",
      message: "Server is healthy",
    });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/watchlist", watchlistRoutes);

  app.get("/api/protected-check", protect, (req, res) => {
    res.json({ userId: req.userId, role: req.userRole });
  });

  app.get("/api/admin-check", protect, authorize("admin"), (req, res) => {
    res.json({ ok: true });
  });

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
