import * as Sentry from "@sentry/bun";
import { env } from "@/config/env";

Sentry.init({
    dsn: env.SENTRY_DSN,
    tracesSampleRate: 1.0,
    sendDefaultPii: true,
    environment: env.NODE_ENV,
});
