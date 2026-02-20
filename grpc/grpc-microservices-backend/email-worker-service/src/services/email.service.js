import { createTransporter } from "../utils/mailer.js";

export async function sendEmail({to, subject, body}) {
    const transporter = createTransporter();

    await transporter.sendMail({
        from: "no-reply@system.com",
        to,
        subject,
        text: body,
    });
}