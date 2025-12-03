import { createRoute } from "@hono/zod-openapi";

import { healthCheckSchema } from "./healthCheck.schema";
import type { RequestHandler } from "@/shared/types/types";

const tags = ["Health Check"];

export const healthCheckRoute = createRoute({
    method: "get",
    path: "/",
    tags,
    summary: "Health check",
    description:
        "Check if the API is running and get server uptime information",
    responses: {
        200: {
            content: { "application/json": { schema: healthCheckSchema } },
            description: "API is running successfully",
        },
    },
});

export type HealthCheck = RequestHandler<typeof healthCheckRoute>;
