import { Router } from "@/lib/openAPI";
import * as routes from "./auth.routes";
import * as controllers from "./auth.controller";

export const authRouter = Router()
    .openapi(routes.signUp, controllers.signUp)
    .openapi(routes.login, controllers.login);
