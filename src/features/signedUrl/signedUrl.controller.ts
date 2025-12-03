import { StatusCodes } from "http-status-codes";

import { getFile } from "@/lib/r2Functions";
import type { GenerateSignedUrl } from "./signedUrl.routes";

export const generateSignedUrl: GenerateSignedUrl = async (c) => {
    const { key } = c.req.valid("query");
    const { url } = await getFile(key);

    return c.json({ url }, StatusCodes.OK);
};
