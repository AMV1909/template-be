import { z } from "@hono/zod-openapi";

import { fileSchema, successResponseSchema } from "@/shared/schemas";
import { userSchema } from "../users/users.schema";

export const signUpSchema = z.object({
    firstName: z.string().min(1).max(255).openapi({ example: "John" }),
    lastName: z.string().min(1).max(255).openapi({ example: "Doe" }),
    email: z
        .email()
        .min(1)
        .max(255)
        .openapi({ example: "john.doe@example.com" }),
    password: z.string().min(8).max(255).openapi({ example: "password" }),
    profilePicture: fileSchema.optional(),
});

export const loginSchema = z.object({
    email: z
        .email()
        .min(1)
        .max(255)
        .openapi({ example: "john.doe@example.com" }),
});

export const successAuthResponseSchema = successResponseSchema(
    userSchema,
    "user",
);

export type SignUpSchema = z.infer<typeof signUpSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
export type SuccessAuthResponseSchema = z.infer<
    typeof successAuthResponseSchema
>;
