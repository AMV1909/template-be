import type { FirebaseUser } from "@/shared/types/types";
import type { users } from "@prisma/client";

export const MOCK_FIREBASE_USERS: FirebaseUser[] = [
    {
        iss: "https://securetoken.google.com/test-project",
        aud: "test-project",
        auth_time: Math.floor(Date.now() / 1000),
        user_id: "firebase-id-1",
        sub: "firebase-id-1",
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 3600,
        email: "john.doe@example.com",
        email_verified: true,
        firebase: {
            identities: {
                email: ["john.doe@example.com"],
            },
            sign_in_provider: "password",
        },
        uid: "firebase-id-1",
    },
    {
        iss: "https://securetoken.google.com/test-project",
        aud: "test-project",
        auth_time: Math.floor(Date.now() / 1000),
        user_id: "firebase-id-2",
        sub: "firebase-id-2",
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 3600,
        email: "jane.doe@example.com",
        email_verified: true,
        firebase: {
            identities: {
                email: ["jane.doe@example.com"],
            },
            sign_in_provider: "password",
        },
        uid: "firebase-id-2",
    },
    {
        iss: "https://securetoken.google.com/test-project",
        aud: "test-project",
        auth_time: Math.floor(Date.now() / 1000),
        user_id: "firebase-id-3",
        sub: "firebase-id-3",
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 3600,
        email: "john.doe2@example.com",
        email_verified: true,
        firebase: {
            identities: {
                email: ["john.doe2@example.com"],
            },
            sign_in_provider: "password",
        },
        uid: "firebase-id-3",
    },
];

export const MOCK_USERS: users[] = [
    {
        id: "user-1",
        firebaseId: MOCK_FIREBASE_USERS[0]!.uid,
        firstName: "John",
        lastName: "Doe",
        fullName: "John Doe",
        email: "john.doe@example.com",
        profilePictureUrl: null,
        isDeleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        id: "user-2",
        firebaseId: MOCK_FIREBASE_USERS[1]!.uid,
        firstName: "Jane",
        lastName: "Doe",
        fullName: "Jane Doe",
        email: "jane.doe@example.com",
        profilePictureUrl: null,
        isDeleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        id: "user-3",
        firebaseId: MOCK_FIREBASE_USERS[2]!.uid,
        firstName: "John",
        lastName: "Doe2",
        fullName: "John Doe2",
        email: "john.doe-different-email@example.com",
        profilePictureUrl: null,
        isDeleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];
