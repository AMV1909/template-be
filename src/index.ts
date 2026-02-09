import { OpenAPIHono } from "@hono/zod-openapi";
import { rateLimiter } from "hono-rate-limiter";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { logger } from "hono/logger";

import { env } from "./config/env";
import { corsOptions } from "./config/cors";
import { router } from "./routes";
import { sentryErrorHandler, sentrySetup } from "./middlewares/sentrySetup";
import "@/config/init";
import "@/lib/sentry";

const app = new OpenAPIHono();

// Middlewares
app.use(sentrySetup);
app.use(
    rateLimiter({
        windowMs: 15 * 60 * 1000,
        limit: 100,
        keyGenerator: (c) =>
            c.req.header("x-forwarded-for") ??
            c.req.header("x-real-ip") ??
            "unknown",
    }),
);
app.use(cors(corsOptions));
app.use(secureHeaders());
app.use(logger());
app.onError(sentryErrorHandler);

// Routes
app.route("/api", router);

// Start server
export default {
    port: env.PORT,
    fetch: app.fetch,
};
