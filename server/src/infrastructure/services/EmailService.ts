import { requireEmail } from "#config/features.config.js";
import type { IEmailService } from "#application/ports/services/IEmailService.js";
import type { ILogger } from "#application/ports/services/ILogger.js";
import { AppError } from "#shared/errors/AppError.js";
import { HTTPStatus } from "#shared/types/HTTPStatus.js";
import nodemailer from "nodemailer";

export class EmailService implements IEmailService {
  private transport?: nodemailer.Transporter;

  constructor(private readonly logger: ILogger) {}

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
    const startedAt = performance.now();
    this.logger.info("Sending email via SMTP");

    try {
      await this.getTransport().sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject,
        text: body,
      });
      this.logger.info("SMTP accepted email", {
        elapsedMs: Math.round(performance.now() - startedAt),
      });
    } catch (error) {
      const code =
        error instanceof Error && "code" in error ? error.code : undefined;
      this.logger.error("SMTP email send failed", {
        elapsedMs: Math.round(performance.now() - startedAt),
        ...(typeof code === "string" && /^[A-Z_]{1,24}$/.test(code)
          ? { code }
          : {}),
      });
      if (error instanceof AppError) throw error;
      throw new AppError(
        "Email delivery failed",
        HTTPStatus.SERVICE_UNAVAILABLE
      );
    }
  }
}
