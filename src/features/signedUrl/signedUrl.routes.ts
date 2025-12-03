import { createRoute } from "@hono/zod-openapi";

import {
    signedUrlQuerySchema,
    signedUrlResponseSchema,
} from "./signedUrl.schema";
import type { RequestHandler } from "@/shared/types/types";

const tags = ["Signed URL"];

export const generateSignedUrlRoute = createRoute({
    method: "get",
    path: "/",
    tags,
    summary: "Generate signed URL",
    description: "Generate a signed URL for accessing a file from storage",
    request: { query: signedUrlQuerySchema },
    responses: {
        200: {
            content: {
                "application/json": { schema: signedUrlResponseSchema },
            },
            description: "Successfully generated signed URL",
        },
    },
});

export type GenerateSignedUrl = RequestHandler<typeof generateSignedUrlRoute>;
