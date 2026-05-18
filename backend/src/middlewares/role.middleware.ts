import type { NextFunction, Request, Response } from "express";
import type { UserRole } from "../constants/roles";
import { AppError } from "../utils/AppError";

export const allowRoles = (allowedRoles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new AppError("User is not authenticated", 401));
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(new AppError("You do not have permission to perform this action", 403));
      return;
    }

    next();
  };
};