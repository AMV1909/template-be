import { Router } from "@/lib/openAPI";
import * as routes from "./todos.routes";
import * as controllers from "./todos.controller";

export const todosRouter = Router()
    .openapi(routes.getUserTodos, controllers.getUserTodos)
    .openapi(routes.createTodo, controllers.createTodo)
    .openapi(routes.updateTodo, controllers.updateTodo)
    .openapi(routes.deleteTodo, controllers.deleteTodo);
