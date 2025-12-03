import { OpenAPIHono } from "@hono/zod-openapi";
import { testClient } from "hono/testing";
import type { Schema } from "hono";

import {
    MOCK_FIREBASE_USERS,
    MOCK_USERS,
} from "@/features/v1/users/users.mock";
import type { AppBindings } from "@/lib/openAPI";

export function createTestApp<S extends Schema>(
    router: OpenAPIHono<AppBindings, S>,
    customVariables?: object,
) {
    const app = new OpenAPIHono<AppBindings, S>();

    app.use("*", async (c, next) => {
        c.set("user", MOCK_USERS[0]!);
        c.set("firebaseUser", MOCK_FIREBASE_USERS[0]!);

        if (customVariables) {
            for (const [key, value] of Object.entries(customVariables)) {
                c.set(key, value);
            }
        }

        await next();
    });

    return app.route("/", router);
}

export function createTestClient<S extends Schema>(
    router: OpenAPIHono<AppBindings, S>,
    customVariables?: object,
) {
    return testClient(createTestApp(router, customVariables));
}
