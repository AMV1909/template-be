import { Scalar } from "@scalar/hono-api-reference";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { Router } from "@/lib/openAPI";
import { v1Router } from "./v1Routes";
import { healthCheckRouter } from "@/features/healthCheck";
import { signedUrlRouter } from "@/features/signedUrl";
import { APP_NAME } from "@/shared/constants";

export const router = Router();

// Health check
router.route("/health", healthCheckRouter);

// Signed URL
router.route("/signed-url", signedUrlRouter);

// Routes
router.route("/v1", v1Router);

// Test error
router.post("/test-error", () => {
    throw new Error("Test error");
});

// Not found
router.notFound((c) =>
    c.json({ message: ReasonPhrases.NOT_FOUND }, StatusCodes.NOT_FOUND),
);

// Documentation
router.openAPIRegistry.registerComponent(
    "securitySchemes",
    "Firebase Auth Token",
    {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Firebase Auth Token",
        name: "Authorization",
        in: "header",
    },
);

router.doc("/docs", (c) => ({
    openapi: "3.0.0",
    info: {
        title: `${APP_NAME} API`,
        version: "1.0.0",
        description: `Documentation for ${APP_NAME} API`,
    },
    servers: [{ url: new URL(c.req.url).origin + "/api" }],
}));
router.get(
    "/ui",
    Scalar({
        url: "/api/docs",
        theme: "deepSpace",
        layout: "modern",
        defaultHttpClient: {
            targetKey: "js",
            clientKey: "fetch",
        },
    }),
);
