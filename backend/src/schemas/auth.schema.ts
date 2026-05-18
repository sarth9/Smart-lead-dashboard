import { z } from "zod";
import { USER_ROLES } from "../constants/roles";

export const registerSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters long")
      .max(60, "Name cannot exceed 60 characters"),

    email: z.string().trim().email("Please provide a valid email address"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters long")
      .max(100, "Password cannot exceed 100 characters"),

    role: z
      .enum([USER_ROLES.ADMIN, USER_ROLES.SALES_USER])
      .optional()
      .default(USER_ROLES.SALES_USER)
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().trim().email("Please provide a valid email address"),

    password: z.string().min(1, "Password is required")
  })
});

export type RegisterInput = z.infer<typeof registerSchema>["body"];
export type LoginInput = z.infer<typeof loginSchema>["body"];