import { describe, it, expect } from "bun:test";
import { StatusCodes } from "http-status-codes";

import { EXAMPLE_SIGNED_URL } from "@/bun.test.setup";
import { createTestClient } from "@/config/test";
import { signedUrlRouter } from "./index";
import { signedUrlResponseSchema } from "./signedUrl.schema";

const client = createTestClient(signedUrlRouter).index;

describe("SignedUrl", () => {
    it("should return 200 with signed URL", async () => {
        const res = await client.$get({
            query: { key: "path/to/file.jpg" },
        });

        expect(res.status).toBe(StatusCodes.OK);

        const data = await res.json();
        const validated = signedUrlResponseSchema.parse(data);

        expect(validated.url).toBe(EXAMPLE_SIGNED_URL);
    });
});
