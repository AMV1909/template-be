import { createUser } from "@/scripts/createUser";
import { prisma } from "./prisma";

const init = async () => {
    await prisma.$connect();

    const isUserAlreadyCreated = await prisma.users.findUnique({
        where: {
            email: "test@test.com",
        },
    });

    if (isUserAlreadyCreated) {
        console.log("Test user already created. Skipping...");
        return await prisma.$disconnect();
    }

    await createUser({
        data: {
            firstName: "Test",
            lastName: "Test",
            email: "test@test.com",
            password: "test1234",
        }
    })

    await prisma.$disconnect();
}

init();