import { z } from "zod";
export const createUserSchema =  z.object({
    body: z.object({
        username:z
        .string()
        .trim()
        .min(3,"Username must have at least 3 characters")
        .max(30),
        email:z
        .string()
        .trim()
        .email("Invalid Email Address"),
        password:z
        .string()
        .min(8,"Password must have at least 8 characters")
    })
});