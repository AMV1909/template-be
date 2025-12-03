import { StatusCodes } from "http-status-codes";
import type { Context } from "hono";

export const healthCheck = async (c: Context) => {
    const healthCheck = {
        uptime: process.uptime(),
        message: "OK",
        timestamp: Date.now(),
    };

    return c.json(healthCheck, StatusCodes.OK);
};
