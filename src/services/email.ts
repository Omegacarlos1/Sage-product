
import { Resend } from "resend";
import type { AppConfig } from "../config/env";

export class EmailService {
  private resend: Resend | null;

  constructor(private config: AppConfig) {
    this.resend = config.resendApiKey
      ? new Resend(config.resendApiKey)
      : null;
  }

  async sendVerificationEmail(email: string, token: string) {
    if (!this.resend) {
      throw new Error("Email service is not configured.");
    }

    const verificationUrl = new URL(
      "/verify-email",
      this.config.frontendUrl,
    );

    verificationUrl.searchParams.set("token", token);

    const { data, error } = await this.resend.emails.send({
      from: this.config.emailFrom,
      to: email,
      subject: "Verify your SAGE LMS email address",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px;">
          <h2>Welcome to SAGE LMS!</h2>
          <p>Thank you for creating an account.</p>
          <p>Please click the button below to verify your email address.</p>
          <a
            href="${verificationUrl.toString()}"
            style="display: inline-block; padding: 12px 24px; background: #15398d; color: white; text-decoration: none; border-radius: 8px;"
          >
            Verify my email
          </a>
          <p>This link expires after 24 hours and can only be used once.</p>
          <p>If you did not create this account, you can ignore this email.</p>
          <p>— The SAGE LMS Team</p>
        </div>
      `,
    });

    if (error) {
      throw new Error(`Failed to send verification email: ${error.message}`);
    }

    return data;
  }
}
