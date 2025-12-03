import { transporter } from "@/config/nodemailer";
import { env } from "@/config/env";

interface Props {
    to: string;
    subject: string;
    text?: string;
    html?: string;
    attachments?: File[];
}

export const sendEmail = async ({
    to,
    subject,
    text = "",
    html,
    attachments,
}: Props) => {
    const attachmentsFormatted = Array.isArray(attachments)
        ? await Promise.all(
              attachments.map(async (file) => ({
                  content: Buffer.from(await file.arrayBuffer()).toString(
                      "base64",
                  ),
                  filename: file.name,
                  type: file.type,
                  disposition: "attachment",
              })),
          )
        : [];

    await transporter
        .sendMail({
            to,
            from: env.EMAIL_SENDER,
            subject,
            text,
            html,
            attachments: attachmentsFormatted,
        })
        .catch((err: object) => console.error(err.toString()));
};
