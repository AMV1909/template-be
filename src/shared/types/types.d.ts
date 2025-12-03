import type { AppBindings } from "@/lib/openAPI";
import type { RouteConfig, RouteHandler } from "@hono/zod-openapi";

export interface FirebaseUser {
    iss: string;
    aud: string;
    auth_time: number;
    user_id: string;
    sub: string;
    iat: number;
    exp: number;
    email: string;
    email_verified: boolean;
    firebase: {
        identities: {
            email: string[];
        };
        sign_in_provider: string;
    };
    uid: string;
}

export type RequestHandler<T extends RouteConfig = RouteConfig> = RouteHandler<
    T,
    AppBindings
>;
