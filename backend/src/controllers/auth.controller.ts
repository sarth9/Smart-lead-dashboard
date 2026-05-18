import type { Request, Response } from "express";
import { User } from "../models/user.model";
import type { LoginInput, RegisterInput } from "../schemas/auth.schema";
import { AppError } from "../utils/AppError";
import { sendSuccessResponse } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";
import { generateToken } from "../utils/jwt";

interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  token: string;
}

export const registerUser = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { name, email, password, role } = req.body as RegisterInput;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new AppError("User with this email already exists", 409);
    }

    const user = await User.create({
      name,
      email,
      password,
      role
    });

    const token = generateToken({
      userId: user._id.toString(),
      role: user.role
    });

    const response: AuthResponse = {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    };

    res
      .status(201)
      .json(sendSuccessResponse("User registered successfully", response));
  }
);

export const loginUser = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body as LoginInput;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401);
    }

    const token = generateToken({
      userId: user._id.toString(),
      role: user.role
    });

    const response: AuthResponse = {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    };

    res.status(200).json(sendSuccessResponse("Login successful", response));
  }
);

export const getCurrentUser = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError("User is not authenticated", 401);
    }

    const user = await User.findById(req.user.userId);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    res.status(200).json(
      sendSuccessResponse("Current user fetched successfully", {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role
        }
      })
    );
  }
);