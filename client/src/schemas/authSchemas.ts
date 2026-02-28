import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .email("Enter a valid email");

export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: emailSchema,
    password: z.string().min(6, "Password must be at least 6 characters")
});

export type SignupFormData = z.infer<typeof signupSchema>;  