import nodemailer from 'nodemailer';
import config from '../config';

export default async function sendEmail({ to, subject, html, from = config.emailFrom }: any) {
    if (!config.smtpOptions) {
        // No mail server configured (hosted demo): log instead of sending
        console.log(`[email not sent] to=${to} subject="${subject}"`);
        return;
    }
    const transporter = nodemailer.createTransport(config.smtpOptions as any);
    await transporter.sendMail({ from, to, subject, html });
}
