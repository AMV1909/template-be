import { z } from "@hono/zod-openapi";
import { ReasonPhrases } from "http-status-codes";

export const paramsSchema = z.object({
    id: z.string().openapi({ example: "id-123" }),
});

export const headersSchema = z.object({
    Authorization: z.string().openapi({ example: "Bearer token" }),
});

export function successResponseSchema<T extends z.ZodTypeAny, K extends string>(
    base: T,
    key: K,
): z.ZodObject<{ message: z.ZodString } & { [P in K]: T }>;
export function successResponseSchema(): z.ZodObject<{ message: z.ZodString }>;
export function successResponseSchema<T extends z.ZodTypeAny, K extends string>(
    base?: T,
    key?: K,
) {
    const baseSchema = z.object({ message: z.string() });

    if (key && base) {
        const shape = { [key]: base } as { [P in K]: T };
        return baseSchema.extend(shape);
    }

    return baseSchema;
}

export const paginatedResponseSchema = <
    T extends z.ZodTypeAny,
    K extends string,
>(
    base: T,
    key: K,
) => {
    const info = z.object({
        page: z.number().openapi({ example: 1 }),
        limit: z.number().openapi({ example: 10 }),
        results: z.number().openapi({ example: 1 }),
        total: z.number().openapi({ example: 1 }),
        nextPage: z.number().nullable().openapi({ example: 2 }),
        previousPage: z.number().nullable().openapi({ example: null }),
    });

    const shape = {
        message: z.string().openapi({ example: ReasonPhrases.OK }),
        [key]: z.array(base),
        info,
    } as {
        message: z.ZodString;
        info: typeof info;
    } & {
        [P in K]: z.ZodArray<T>;
    };

    return z.object(shape);
};

export const fileSchema = z.instanceof(File).openapi({
    type: "string",
    format: "binary",
    description: "File",
});

export const badRequestSchema = z.object({
    message: z.string().openapi({ example: ReasonPhrases.BAD_REQUEST }),
});

export const unauthorizedSchema = z.object({
    message: z.string().openapi({ example: ReasonPhrases.UNAUTHORIZED }),
});

export const notFoundSchema = z.object({
    message: z.string().openapi({ example: ReasonPhrases.NOT_FOUND }),
});

export const conflictSchema = z.object({
    message: z.string().openapi({ example: ReasonPhrases.CONFLICT }),
});

export const arrayQueryParamSchema = <T extends z.ZodTypeAny>(schema: T) => {
    return z
        .union([z.array(schema), schema])
        .transform((val) => (Array.isArray(val) ? val : [val]));
};
