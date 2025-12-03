import { Router } from "@/lib/openAPI";
import * as routes from "./healthCheck.routes";
import * as controllers from "./healthCheck.controller";

export const healthCheckRouter = Router().openapi(
    routes.healthCheckRoute,
    controllers.healthCheck,
);
