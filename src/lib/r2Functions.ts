import {
    GetObjectCommand,
    CopyObjectCommand,
    DeleteObjectCommand,
    type PutObjectCommandOutput,
    type CopyObjectCommandOutput,
    type CopyObjectCommandInput,
    PutObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import { r2Client } from "@/config/r2";
import { env } from "@/config/env";

const formatKey = (key: string) => {
    const action: Record<typeof env.NODE_ENV, () => string> = {
        local: () => `dev/${key}`,
        test: () => `test/${key}`,
        development: () => `dev/${key}`,
        staging: () => `staging/${key}`,
        production: () => `prod/${key}`,
    };

    return action[env.NODE_ENV]();
};

export const uploadFile = async (
    file: File,
    key: string,
): Promise<PutObjectCommandOutput> => {
    const buffer = Buffer.from(await file.arrayBuffer());

    const params = {
        Bucket: env.R2_BUCKET_NAME,
        Key: formatKey(key),
        Body: buffer,
        ContentType: file.type,
    };

    try {
        const command = new PutObjectCommand(params);

        return await r2Client.send(command);
    } catch (error) {
        console.error("Error uploading file to R2:", error);
        throw new Error("Error uploading file to R2");
    }
};

export const getFile = async (key: string): Promise<{ url: string }> => {
    const params = {
        Bucket: env.R2_BUCKET_NAME,
        Key: formatKey(key),
    };

    try {
        const command = new GetObjectCommand(params);
        const url = await getSignedUrl(r2Client, command, { expiresIn: 3600 }); // URL expires in 1 hour

        return { url };
    } catch (error) {
        console.error("Error getting file from R2:", error);
        throw new Error("Error getting file from R2");
    }
};

export const duplicateFile = async (
    sourceKey: string,
    destinationKey: string,
): Promise<CopyObjectCommandOutput> => {
    const sourceBucket = env.R2_BUCKET_NAME;
    const sourcePath = formatKey(sourceKey);
    const destinationPath = formatKey(destinationKey);

    const encodedSourcePath = encodeURIComponent(sourcePath);
    const copySource = `/${sourceBucket}/${encodedSourcePath}`;

    const params: CopyObjectCommandInput = {
        Bucket: sourceBucket,
        CopySource: copySource,
        Key: destinationPath,
    };

    try {
        const command = new CopyObjectCommand(params);

        return await r2Client.send(command);
    } catch (error) {
        console.error("Error duplicating file in R2:", error);
        throw new Error("Error duplicating file in R2");
    }
};

export const deleteFile = async (key: string) => {
    const params = {
        Bucket: env.R2_BUCKET_NAME,
        Key: formatKey(key),
    };

    try {
        const command = new DeleteObjectCommand(params);
        await r2Client.send(command);
    } catch (error) {
        console.error("Error deleting file from R2:", error);
        throw new Error("Error deleting file from R2");
    }
};
