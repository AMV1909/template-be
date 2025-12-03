import { createRoute } from "@hono/zod-openapi";

import {
    paginatedTodosSchema,
    todoResponseSchema,
    queryTodosSchema,
    createTodoSchema,
    updateTodoSchema,
} from "./todos.schema";
import {
    badRequestSchema,
    notFoundSchema,
    paramsSchema,
    successResponseSchema,
} from "@/shared/schemas";
import type { RequestHandler } from "@/shared/types/types";

const tags = ["Todos"];

export const getUserTodos = createRoute({
    method: "get",
    path: "/",
    tags,
    summary: "Get user todos",
    description:
        "Retrieve a paginated list of todos for the authenticated user",
    request: { query: queryTodosSchema },
    responses: {
        200: {
            content: { "application/json": { schema: paginatedTodosSchema } },
            description: "Successfully retrieved todos",
        },
        400: {
            content: { "application/json": { schema: badRequestSchema } },
            description: "Bad request",
        },
    },
});

export const createTodo = createRoute({
    method: "post",
    path: "/",
    tags,
    summary: "Create a new todo",
    description: "Create a new todo for the authenticated user",
    request: {
        body: {
            content: { "multipart/form-data": { schema: createTodoSchema } },
        },
    },
    responses: {
        201: {
            content: {
                "application/json": {
                    schema: todoResponseSchema,
                },
            },
            description: "Successfully created todo",
        },
        400: {
            content: { "application/json": { schema: badRequestSchema } },
            description: "Bad request",
        },
    },
});

export const updateTodo = createRoute({
    method: "put",
    path: "/:id",
    tags,
    summary: "Update a todo",
    description: "Update a todo for the authenticated user",
    request: {
        params: paramsSchema,
        body: {
            content: { "multipart/form-data": { schema: updateTodoSchema } },
        },
    },
    responses: {
        200: {
            content: {
                "application/json": {
                    schema: todoResponseSchema,
                },
            },
            description: "Successfully updated todo",
        },
        400: {
            content: { "application/json": { schema: badRequestSchema } },
            description: "Bad request",
        },
        404: {
            content: { "application/json": { schema: notFoundSchema } },
            description: "Todo not found",
        },
    },
});

export const deleteTodo = createRoute({
    method: "delete",
    path: "/:id",
    tags,
    summary: "Delete a todo",
    description: "Delete a todo for the authenticated user",
    request: {
        params: paramsSchema,
    },
    responses: {
        200: {
            content: {
                "application/json": { schema: successResponseSchema() },
            },
            description: "Successfully deleted todo",
        },
        404: {
            content: { "application/json": { schema: notFoundSchema } },
            description: "Todo not found",
        },
    },
});

export type GetUserTodos = RequestHandler<typeof getUserTodos>;
export type CreateTodo = RequestHandler<typeof createTodo>;
export type UpdateTodo = RequestHandler<typeof updateTodo>;
export type DeleteTodo = RequestHandler<typeof deleteTodo>;
