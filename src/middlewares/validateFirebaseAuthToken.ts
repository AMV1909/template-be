import { ReasonPhrases, StatusCodes } from "http-status-codes";
import type { Handler } from "hono";

import { firebaseAdmin } from "@/config/firebase";
import { prisma } from "@/config/prisma";

export const validateFirebaseAuthToken: Handler = async (c, next) => {
    const token = c.req.header("Authorization")?.split("Bearer ")[1];

    if (!token)
        return c.json(
            { message: ReasonPhrases.UNAUTHORIZED },
            StatusCodes.UNAUTHORIZED,
        );

    try {
        const firebaseUser = await firebaseAdmin
            .auth()
            .verifyIdToken(token)
            .then((user) => user);

        const user = await prisma.users.findUnique({
            where: { firebaseId: firebaseUser.uid },
        });

        if (!user)
            return c.json(
                { message: ReasonPhrases.UNAUTHORIZED },
                StatusCodes.UNAUTHORIZED,
            );

        c.set("firebaseUser", firebaseUser);
        c.set("user", user);

        await next();
    } catch (error) {
        console.error("Error validating firebase auth token:", error);

        return c.json(
            { message: ReasonPhrases.UNAUTHORIZED },
            StatusCodes.UNAUTHORIZED,
        );
    }
};
