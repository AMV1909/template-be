import type { Prisma } from "@prisma/client";

import { firebaseAdmin } from "@/config/firebase";
import { generateRandomString } from "@/shared/helpers/generators";
import { sendEmail } from "@/lib/sendEmail";
import { APP_NAME, userProfilePictureUrlKey } from "@/shared/constants";
import { prisma } from "@/config/prisma";
import { uploadFile } from "@/lib/r2Functions";
import { replaceKeyWithSignedUrl } from "@/shared/helpers/signedUrl";

interface Props {
    data: Omit<Prisma.usersCreateInput, "firebaseId" | "fullName"> & {
        password?: string;
    };
    profilePicture?: File;
}

export const createUser = async ({ data, profilePicture }: Props) => {
    const password = data.password || generateRandomString(10);

    return await firebaseAdmin
        .auth()
        .createUser({
            email: data.email,
            emailVerified: true,
            password,
        })
        .then(async (firebaseUser) => {
            if (!data.password) {
                const resetLink = await firebaseAdmin
                    .auth()
                    .generatePasswordResetLink(data.email);

                await sendEmail({
                    to: data.email,
                    subject: `Welcome to ${APP_NAME}`,
                    html: `
                        <h1>Welcome to ${APP_NAME}!</h1>
                        <p>Your account has been created successfully!</p>
                        <p>Click <a href="${resetLink}">here</a> to set up your password.</p>
                    `,
                });
            }

            delete data.password;
            let profilePictureUrl;

            if (profilePicture) {
                profilePictureUrl = userProfilePictureUrlKey(
                    profilePicture.name,
                );
                await uploadFile(profilePicture, profilePictureUrl);
            }

            const user = await prisma.users.create({
                data: {
                    ...data,
                    profilePictureUrl,
                    firebaseId: firebaseUser.uid,
                    fullName: `${data.firstName} ${data.lastName}`,
                },
            });

            if (profilePictureUrl)
                await replaceKeyWithSignedUrl(user, "profilePictureUrl");

            return user;
        });
};
