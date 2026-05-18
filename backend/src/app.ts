import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import {
  globalErrorHandler,
  notFoundHandler
} from "./middlewares/error.middleware";
import { authRoutes } from "./routes/auth.routes";
import { leadRoutes } from "./routes/lead.routes";
import { sendSuccessResponse } from "./utils/apiResponse";

export const app = express();

/**
 * CORS configuration
 *
 * This supports:
 * - Local Vite frontend: http://localhost:5173
 * - Local Docker frontend: http://localhost:3000
 * - Deployed Vercel frontend
 *
 * Make sure backend/.env has:
 * CORS_ORIGINS=http://localhost:5173,http://localhost:3000,https://smart-lead-dashboard-two.vercel.app
 */
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }

      if (env.corsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true
  })
);

app.use(helmet());

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

if (env.nodeEnv === "development") {
  app.use(morgan("dev"));
}

app.get("/", (_req, res) => {
  res.status(200).json(
    sendSuccessResponse("Smart Leads Dashboard API is running", {
      version: "1.0.0",
      environment: env.nodeEnv,
      allowedOrigins: env.corsOrigins
    })
  );
});

app.get("/health", (_req, res) => {
  res.status(200).json(
    sendSuccessResponse("Server health check passed", {
      status: "healthy",
      timestamp: new Date().toISOString()
    })
  );
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/leads", leadRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);