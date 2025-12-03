import { z } from "@hono/zod-openapi";

export const signedUrlQuerySchema = z.object({
    key: z.string().min(1).openapi({ example: "path/to/file.jpg" }),
});

export const signedUrlResponseSchema = z.object({
    url: z.url().openapi({
        example: "https://storage.example.com/file.jpg?signature=...",
    }),
});

export type SignedUrlQuerySchema = z.infer<typeof signedUrlQuerySchema>;
export type SignedUrlResponseSchema = z.infer<typeof signedUrlResponseSchema>;
