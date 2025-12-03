import { createRoute } from "@hono/zod-openapi";

import { loginSchema, signUpSchema } from "./auth.schemas";
import { userSchema } from "../users/users.schema";
import {
    successResponseSchema,
    unauthorizedSchema,
    conflictSchema,
    badRequestSchema,
    headersSchema,
} from "@/shared/schemas";
import { validateFirebaseAuthToken } from "@/middlewares/validateFirebaseAuthToken";
import type { RequestHandler } from "@/shared/types/types";

const tags = ["Auth"];

export const signUp = createRoute({
    method: "post",
    path: "/sign-up",
    tags,
    summary: "Sign up a new user",
    description: "Create a new user account with optional profile picture",
    request: {
        body: {
            content: {
                "multipart/form-data": { schema: signUpSchema },
            },
        },
    },
    responses: {
        201: {
            content: {
                "application/json": {
                    schema: successResponseSchema(userSchema, "user"),
                },
            },
            description: "Successfully created user",
        },
        400: {
            content: { "application/json": { schema: badRequestSchema } },
            description: "Bad request",
        },
        409: {
            content: { "application/json": { schema: conflictSchema } },
            description: "Email already exists",
        },
    },
});

export const login = createRoute({
    method: "post",
    path: "/login",
    tags,
    summary: "Login user",
    description: "Authenticate and login an existing user",
    request: {
        headers: headersSchema,
        body: {
            content: {
                "application/json": {
                    schema: loginSchema,
                },
            },
        },
    },
    middleware: [validateFirebaseAuthToken],
    responses: {
        200: {
            content: {
                "application/json": {
                    schema: successResponseSchema(userSchema, "user"),
                },
            },
            description: "Successfully logged in",
        },
        400: {
            content: { "application/json": { schema: badRequestSchema } },
            description: "Bad request",
        },
        401: {
            content: { "application/json": { schema: unauthorizedSchema } },
            description: "Invalid credentials",
        },
    },
});

export type SignUp = RequestHandler<typeof signUp>;
export type Login = RequestHandler<typeof login>;
