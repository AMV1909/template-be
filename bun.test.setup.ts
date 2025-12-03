import { beforeEach, mock } from "bun:test";
import { PrismockClient } from "prismock";
import type { CreateRequest } from "firebase-admin/auth";

import {
    MOCK_FIREBASE_USERS,
    MOCK_USERS,
} from "@/features/v1/users/users.mock";
import { MOCK_TODOS } from "./src/features/v1/todos/todos.mock";
import { generateRandomString } from "@/shared/helpers/generators";

// Firebase
mock.module("@/config/firebase", () => ({
    firebaseAdmin: {
        auth: () => ({
            verifyIdToken: mock((token) => {
                const firebaseUser = MOCK_FIREBASE_USERS.find(
                    (user) => user.uid === token,
                );

                if (!firebaseUser) return Promise.reject();

                return Promise.resolve(firebaseUser);
            }),
            createUser: mock(({ email }: CreateRequest) => {
                return Promise.resolve({
                    uid: generateRandomString(10),
                    email,
                });
            }),
        }),
    },
}));

// Prisma
export const prismaMock = new PrismockClient();

mock.module("@/config/prisma", () => ({
    prisma: prismaMock,
}));

beforeEach(() => {
    prismaMock.todos.deleteMany();
    prismaMock.users.deleteMany();

    prismaMock.users.createMany({
        data: MOCK_USERS,
    });

    prismaMock.todos.createMany({
        data: MOCK_TODOS,
    });
});

// R2 Functions
export const EXAMPLE_SIGNED_URL =
    "https://example.com/signed-url?signature=abc123";

mock.module("@/lib/r2Functions", () => ({
    getFile: mock(() => Promise.resolve({ url: EXAMPLE_SIGNED_URL })),
    uploadFile: mock(() => Promise.resolve({})),
    deleteFile: mock(() => Promise.resolve()),
    duplicateFile: mock(() => Promise.resolve({})),
}));

// Email
mock.module("@/lib/sendEmail", () => ({
    sendEmail: mock(() => Promise.resolve()),
}));
