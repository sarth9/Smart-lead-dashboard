import dotenv from "dotenv";

dotenv.config();

interface EnvConfig {
  port: number;
  nodeEnv: string;
  mongoUri: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  frontendUrl: string;
  corsOrigins: string[];
}

const requiredEnvVariables = ["MONGO_URI", "JWT_SECRET", "FRONTEND_URL"];

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing required environment variable: ${variable}`);
  }
}

const parseCorsOrigins = (): string[] => {
  const origins = process.env.CORS_ORIGINS || process.env.FRONTEND_URL || "";

  return origins
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const env: EnvConfig = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI as string,
  jwtSecret: process.env.JWT_SECRET as string,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  frontendUrl: process.env.FRONTEND_URL as string,
  corsOrigins: parseCorsOrigins()
};