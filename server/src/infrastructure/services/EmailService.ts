import { requireEmail } from "#config/features.config.js";
import type { IEmailService } from "#application/ports/services/IEmailService.js";
import nodemailer from "nodemailer";

export class EmailService implements IEmailService {
  private transport?: nodemailer.Transporter;

  private getTransport(): nodemailer.Transporter {
    requireEmail();
    if (!process.env.SMTP_HOST || !process.env.SMTP_PORT) {
      throw new Error("Set SMTP_HOST and SMTP_PORT to enable email");
    }
    return (this.transport ??= nodemailer.createTransport({
      host: process.env.SMTP_HOST!,
      port: Number(process.env.SMTP_PORT),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    }));
  }
  async sendEmail({
    to,
    subject,
    body,
  }: {
    to: string;
    subject: string;
    body: string;
  }): Promise<void> {
    await this.getTransport().sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject,
      text: body,
    });
  }
}
