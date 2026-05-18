import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { verifyToken } from "../utils/jwt";

export const authMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    next(new AppError("Authentication token is missing", 401));
    return;
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    next(new AppError("Authentication token is missing", 401));
    return;
  }

  try {
    const decoded = verifyToken(token);

    req.user = {
      userId: decoded.userId,
      role: decoded.role
    };

    next();
  } catch {
    next(new AppError("Invalid or expired authentication token", 401));
  }
};