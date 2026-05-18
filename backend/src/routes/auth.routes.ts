import { Router } from "express";
import {
  getCurrentUser,
  loginUser,
  registerUser
} from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validate.middleware";
import { loginSchema, registerSchema } from "../schemas/auth.schema";

export const authRoutes = Router();

authRoutes.post("/register", validateRequest(registerSchema), registerUser);

authRoutes.post("/login", validateRequest(loginSchema), loginUser);

authRoutes.get("/me", authMiddleware, getCurrentUser);