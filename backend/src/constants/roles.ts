export const USER_ROLES = {
  ADMIN: "ADMIN",
  SALES_USER: "SALES_USER"
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];