import nodemailer from 'nodemailer';
import type { ContactPayload } from '../types.js';

export interface MailResult {
  emailed: boolean;
  reason?: string;
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const to = process.env.CONTACT_RECEIVER_EMAIL?.trim() || 'joshuaeviota60@gmail.com';

  if (!host || !user || !pass) {
    return null;
  }

  return { host, port, user, pass, to };
}

export async function sendContactEmail(payload: ContactPayload): Promise<MailResult> {
  const config = getSmtpConfig();
  if (!config) {
    return {
      emailed: false,
      reason: 'SMTP credentials are not configured in .env',
    };
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${config.user}>`,
    to: config.to,
    replyTo: payload.email,
    subject: payload.subject || `Portfolio Inquiry from ${payload.name}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
  });

  return { emailed: true };
}
