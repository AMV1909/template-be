import { describe, it, expect } from "bun:test";
import { StatusCodes } from "http-status-codes";

import { createTestClient } from "@/config/test";
import { healthCheckRouter } from "./index";
import { healthCheckSchema } from "./healthCheck.schema";

const client = createTestClient(healthCheckRouter)[""]!;

describe("HealthCheck", () => {
    it("should return 200 with health check data", async () => {
        const res = await client.$get({ param: {} });

        expect(res.status).toBe(StatusCodes.OK);

        const data = await res.json();
        const validated = healthCheckSchema.parse(data);

        expect(validated.message).toBe("OK");
        expect(typeof validated.uptime).toBe("number");
        expect(validated.uptime).toBeGreaterThanOrEqual(0);
        expect(typeof validated.timestamp).toBe("number");
        expect(validated.timestamp).toBeGreaterThan(0);
    });
});
