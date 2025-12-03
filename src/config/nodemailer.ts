import { createTransport } from "nodemailer";
import { env } from "./env";

export const transporter = createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: env.EMAIL_SENDER,
        pass: env.PASSWORD_APP_GMAIL,
    },
});
