import { Router } from "@/lib/openAPI";
import * as routes from "./signedUrl.routes";
import * as controllers from "./signedUrl.controller";

export const signedUrlRouter = Router().openapi(
    routes.generateSignedUrlRoute,
    controllers.generateSignedUrl,
);
