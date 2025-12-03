import { z } from "@hono/zod-openapi";

export const healthCheckSchema = z.object({
    uptime: z.number().openapi({ example: 123.456 }),
    message: z.string().openapi({ example: "OK" }),
    timestamp: z.number().openapi({ example: 1699999999999 }),
});

export type HealthCheckSchema = z.infer<typeof healthCheckSchema>;
