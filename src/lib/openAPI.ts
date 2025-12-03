import { OpenAPIHono } from "@hono/zod-openapi";
import type { users } from "@prisma/client";

import type { FirebaseUser } from "@/shared/types/types";

export interface AppBindings {
    Variables: {
        firebaseUser: FirebaseUser;
        user: users;
        [key: string]: unknown;
    };
}

export const Router = () => new OpenAPIHono<AppBindings>();
