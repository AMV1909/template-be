import { z, ZodError, prettifyError } from "zod";

const envSchema = z.object({
    // Server
    NODE_ENV: z
        .enum(["local", "test", "development", "staging", "production"])
        .default("local"),
    PORT: z.number().default(5000),

    // Database
    DATABASE_URL: z.url(),
    REDIS_URL: z.url(),

    // R2
    R2_ACCESS_ENDPOINT: z.string().min(1),
    R2_ACCESS_KEY_ID: z.string().min(1),
    R2_SECRET_ACCESS_KEY: z.string().min(1),
    R2_BUCKET_NAME: z.string().min(1),

    // Email
    EMAIL_SENDER: z.string().min(1),
    PASSWORD_APP_GMAIL: z.string().min(1),

    // Sentry
    SENTRY_DSN: z.string().min(1),
});

type Env = z.infer<typeof envSchema>;

function validateEnv(): Env {
    try {
        return envSchema.parse(process.env);
    } catch (error) {
        if (error instanceof ZodError) throw new Error(prettifyError(error));

        throw error;
    }
}

export const env = validateEnv();
