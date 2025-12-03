import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { prisma } from "@/config/prisma";
import { createUser } from "@/scripts/createUser";
import { replaceKeyWithSignedUrl } from "@/shared/helpers/signedUrl";
import type { Login, SignUp } from "./auth.routes";

export const signUp: SignUp = async (c) => {
    const { profilePicture, ...data } = c.req.valid("form");

    const emailExists = await prisma.users.findUnique({
        where: { email: data.email },
    });

    if (emailExists)
        return c.json(
            { message: "Email already exists" },
            StatusCodes.CONFLICT,
        );

    const user = await createUser({
        data,
        ...(profilePicture && { profilePicture }),
    });

    return c.json(
        {
            message: ReasonPhrases.CREATED,
            user,
        },
        StatusCodes.CREATED,
    );
};

export const login: Login = async (c) => {
    const { email } = c.req.valid("json");
    const { email: firebaseUserEmail } = c.get("firebaseUser");

    if (email !== firebaseUserEmail)
        return c.json(
            { message: ReasonPhrases.UNAUTHORIZED },
            StatusCodes.UNAUTHORIZED,
        );

    const user = await prisma.users.findUnique({
        where: { email, isDeleted: false },
    });

    if (!user)
        return c.json(
            { message: ReasonPhrases.UNAUTHORIZED },
            StatusCodes.UNAUTHORIZED,
        );

    await replaceKeyWithSignedUrl(user, "profilePictureUrl");

    return c.json(
        {
            message: ReasonPhrases.OK,
            user,
        },
        StatusCodes.OK,
    );
};
