import { HTTPException } from "hono/http-exception";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import type { ErrorHandler, Handler } from "hono";
import * as Sentry from "@sentry/bun";

import { env } from "@/config/env";
import type { FirebaseUser } from "@/shared/types/types";

export const sentrySetup: Handler = async (c, next) => {
    const firebaseUser: FirebaseUser | undefined = c.get("firebaseUser");

    if (firebaseUser) Sentry.setUser({ email: firebaseUser.email });

    await next();
};

export const sentryErrorHandler: ErrorHandler = async (error, c) => {
    if (error instanceof HTTPException) return error.getResponse();

    if (env.NODE_ENV !== "local") {
        const query = c.req.query();
        const params = c.req.param();
        const url = c.req.url;
        const method = c.req.method;
        const headers = Object.fromEntries(c.req.raw.headers);
        const body = await c.req
            .json()
            .catch(async () => await c.req.parseBody().catch(() => null));

        Sentry.captureException(error, {
            extra: {
                query,
                params,
                body,
                url,
                method,
                headers,
            },
        });
    }

    console.error(error);

    return c.json(
        { message: ReasonPhrases.INTERNAL_SERVER_ERROR },
        StatusCodes.INTERNAL_SERVER_ERROR,
    );
};
