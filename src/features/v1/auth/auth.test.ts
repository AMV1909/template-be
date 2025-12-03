import { describe, it, expect } from "bun:test";
import { StatusCodes } from "http-status-codes";

import { createTestClient } from "@/config/test";
import { authRouter } from "./index";
import { successAuthResponseSchema } from "./auth.schemas";
import { MOCK_FIREBASE_USERS, MOCK_USERS } from "../users/users.mock";

const app = createTestClient(authRouter);

describe("Auth", () => {
    describe("Sign up", () => {
        it("should return 201 with user", async () => {
            const res = await app["sign-up"].$post({
                form: {
                    firstName: "Test",
                    lastName: "Test",
                    email: "test@test.com",
                    password: "password",
                    profilePicture: new File(["test"], "test.jpg", {
                        type: "image/jpeg",
                    }),
                },
            });

            expect(res.status).toBe(StatusCodes.CREATED);

            const data = await res.json();
            const { user } = successAuthResponseSchema.parse(data);

            expect(user.firstName).toBe("Test");
            expect(user.lastName).toBe("Test");
            expect(user.fullName).toBe("Test Test");
            expect(user.email).toBe("test@test.com");
            expect(user.firebaseId).toBeTruthy();
            expect(user.profilePictureUrl).toBeTruthy();
            expect(user.isDeleted).toBe(false);
            expect(user.createdAt).toBeTruthy();
            expect(user.updatedAt).toBeNull();
        });

        it("should return 400 when schema validation fails", async () => {
            const res = await app["sign-up"].$post({
                form: {
                    firstName: "",
                    lastName: "",
                    email: "",
                    password: "",
                },
            });

            expect(res.status).toBe(StatusCodes.BAD_REQUEST);
        });

        it("should return 409 when email already exists", async () => {
            const res = await app["sign-up"].$post({
                form: {
                    firstName: "Test",
                    lastName: "Test",
                    email: MOCK_USERS[0]!.email,
                    password: "password",
                },
            });

            expect(res.status).toBe(StatusCodes.CONFLICT);

            const data = await res.json();

            expect(data.message).toBe("Email already exists");
        });
    });

    describe("Login", () => {
        it("should return 200 with user when successful login", async () => {
            const res = await app["login"].$post({
                header: {
                    Authorization: `Bearer ${MOCK_FIREBASE_USERS[0]!.uid}`,
                },
                json: {
                    email: MOCK_USERS[0]!.email,
                },
            });

            expect(res.status).toBe(StatusCodes.OK);

            const data = await res.json();
            const { user } = successAuthResponseSchema.parse(data);

            expect(user.firstName).toBe(MOCK_USERS[0]!.firstName);
            expect(user.lastName).toBe(MOCK_USERS[0]!.lastName);
            expect(user.fullName).toBe(MOCK_USERS[0]!.fullName);
            expect(user.email).toBe(MOCK_USERS[0]!.email);
            expect(user.firebaseId).toBe(MOCK_USERS[0]!.firebaseId);
            expect(user.profilePictureUrl).toBe(
                MOCK_USERS[0]!.profilePictureUrl,
            );
            expect(user.isDeleted).toBe(MOCK_USERS[0]!.isDeleted);
            expect(user.createdAt).toBe(MOCK_USERS[0]!.createdAt.toISOString());
            expect(user.updatedAt).toBe(MOCK_USERS[0]!.updatedAt.toISOString());
        });

        it("should return 400 when schema validation fails", async () => {
            const res = await app["login"].$post({
                header: {
                    Authorization: `Bearer ${MOCK_FIREBASE_USERS[0]!.uid}`,
                },
                json: {
                    email: "",
                },
            });

            expect(res.status).toBe(StatusCodes.BAD_REQUEST);
        });

        it("should return 401 when invalid token", async () => {
            const res = await app["login"].$post({
                header: {
                    Authorization: "Bearer invalid-token",
                },
                json: {
                    email: MOCK_USERS[0]!.email,
                },
            });

            expect(res.status).toBe(StatusCodes.UNAUTHORIZED);
        });

        it("should return 401 when email from firebase auth token does not match email from request", async () => {
            const res = await app["login"].$post({
                header: {
                    Authorization: `Bearer ${MOCK_FIREBASE_USERS[2]!.uid}`,
                },
                json: {
                    email: "invalid-email@example.com",
                },
            });

            expect(res.status).toBe(StatusCodes.UNAUTHORIZED);
        });

        it("should return 401 when user not found", async () => {
            const res = await app["login"].$post({
                header: {
                    Authorization: `Bearer ${MOCK_FIREBASE_USERS[2]!.uid}`,
                },
                json: {
                    email: MOCK_FIREBASE_USERS[2]!.email,
                },
            });

            expect(res.status).toBe(StatusCodes.UNAUTHORIZED);
        });
    });
});
