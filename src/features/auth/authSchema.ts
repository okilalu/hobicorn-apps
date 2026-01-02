import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .nonempty("Email cannot be empty")
    .email("Email is not valid"),
  password: z
    .string()
    .nonempty("Password be empty")
    .min(8, "Must be 8 character"),
});

export const registerSchema = z.object({
  email: z
    .string()
    .nonempty("Email cannot be empty")
    .email("Email is not valid"),
  password: z
    .string()
    .nonempty("Password be empty")
    .min(8, "Must be 8 character"),
  role: z.string().nonempty("Role cannot be empty"),
});

export type LoginSchema = z.infer<typeof loginSchema>;
export type RegisterSchema = z.infer<typeof registerSchema>;
