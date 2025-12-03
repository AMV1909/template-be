import { z } from "@hono/zod-openapi";

export const userSchema = z.object({
    id: z.string().openapi({ example: "user-1" }),
    firstName: z.string().openapi({ example: "John" }),
    lastName: z.string().openapi({ example: "Doe" }),
    fullName: z.string().openapi({ example: "John Doe" }),
    email: z.email().openapi({ example: "john.doe@example.com" }),
    firebaseId: z.string().openapi({ example: "firebase123" }),
    profilePictureUrl: z
        .string()
        .nullable()
        .openapi({ example: "https://example.com/image.jpg" }),
    isDeleted: z.boolean().openapi({ example: false }),
    createdAt: z.string().openapi({ example: new Date().toISOString() }),
    updatedAt: z
        .string()
        .openapi({ example: new Date().toISOString() })
        .nullable(),
});

export type UserSchema = z.infer<typeof userSchema>;
