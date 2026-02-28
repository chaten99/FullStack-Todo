import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();

const envSchema = z.object({
  PORT: z.string().default("3000"),
  MONGODB_URL: z.string().min(1, "MONGODB_URL is required"),
  JWT_SECRET: z.string().min(6, "JWT_SECERT must be of atleast 6 characters"),
  FRONTEND_URL: z.string().min(1, "FRONTEND_URL is required"),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  CLOUDINARY_CLOUD_NAME: z.string().min(1, "CLOUDINARY_CLOUD_NAME is required"),
  CLOUDINARY_API_KEY: z.string().min(1, "CLOUDINARY_API_KEY is required"),
  CLOUDINARY_API_SECRET: z.string().min(1, "CLOUDINARY_API_SECRET is required")
});

const parsedEnv = envSchema.safeParse(process.env);
if (!parsedEnv.success) {
  console.error("Invalid environment variables");
  console.error(parsedEnv.error.format());
  process.exit(1);
}

export const env = parsedEnv.data;
