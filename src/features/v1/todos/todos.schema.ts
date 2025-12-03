import { z } from "@hono/zod-openapi";
import { todoStatus } from "@prisma/client";

import {
    paginatedResponseSchema,
    successResponseSchema,
    fileSchema,
    arrayQueryParamSchema,
} from "@/shared/schemas";

export const todosSchema = z.object({
    id: z.string().openapi({ example: "todo-1" }),
    title: z.string().openapi({ example: "Buy groceries" }),
    description: z
        .string()
        .nullable()
        .openapi({ example: "Get milk, eggs, and bread" }),
    imageUrl: z
        .string()
        .nullable()
        .openapi({ example: "https://example.com/image.jpg" }),
    status: z.enum(todoStatus).openapi({ example: todoStatus.IN_PROGRESS }),
    isDeleted: z.boolean().openapi({ example: false }),
    userId: z.string().openapi({ example: "user-1" }),
    createdAt: z.string().openapi({ example: new Date().toISOString() }),
    updatedAt: z
        .string()
        .openapi({ example: new Date().toISOString() })
        .nullable(),
});

export const todoResponseSchema = successResponseSchema(todosSchema, "todo");

export const paginatedTodosSchema = paginatedResponseSchema(
    todosSchema,
    "todos",
);

export const queryTodosSchema = z.object({
    page: z.coerce.number().min(1).default(1).openapi({ example: 1 }),
    limit: z.coerce
        .number()
        .min(1)
        .max(20)
        .default(20)
        .openapi({ example: 20 }),
    search: z.string().optional().openapi({ example: "Buy groceries" }),
    status: arrayQueryParamSchema(z.enum(todoStatus))
        .optional()
        .openapi({ example: [todoStatus.IN_PROGRESS] }),
});

export const createTodoSchema = z.object({
    title: z.string().min(1).max(255).openapi({ example: "Buy groceries" }),
    description: z
        .string()
        .max(1000)
        .optional()
        .openapi({ example: "Get milk, eggs, and bread" }),
    image: fileSchema.optional(),
});

export const updateTodoSchema = createTodoSchema
    .extend({
        status: z
            .enum(todoStatus)
            .optional()
            .openapi({ example: todoStatus.COMPLETED }),
    })
    .partial();

export type TodosSchema = z.infer<typeof todosSchema>;
export type TodoResponseSchema = z.infer<typeof todoResponseSchema>;
export type PaginatedTodosSchema = z.infer<typeof paginatedTodosSchema>;
export type QueryTodosSchema = z.infer<typeof queryTodosSchema>;
export type CreateTodoSchema = z.infer<typeof createTodoSchema>;
export type UpdateTodoSchema = z.infer<typeof updateTodoSchema>;
