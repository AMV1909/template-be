import { FRONTEND_BASE_URL } from "@/shared/constants";

export const corsOptions = {
    origin: (origin: string) => {
        const allowedOrigins = ["http://localhost:3000"];
        const pattern = new RegExp(
            `^https:\\/\\/.*\\.${FRONTEND_BASE_URL}\\.pages\\.dev$`,
            "i",
        );

        if (!origin || allowedOrigins.includes(origin) || pattern.test(origin))
            return origin;

        return null;
    },
    credentials: true,
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
};
