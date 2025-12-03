import { Router } from "@/lib/openAPI";
import { validateFirebaseAuthToken } from "@/middlewares/validateFirebaseAuthToken";
import { authRouter, todosRouter } from "@/features/v1";

export const v1Router = Router()
    .route("/auth", authRouter)
    .use("*", validateFirebaseAuthToken)
    .route("/todos", todosRouter);
