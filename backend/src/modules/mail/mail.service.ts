import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { google } from 'googleapis';
import ejs from 'ejs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Escapes text before it goes into the HTML of an email.
const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  );

export interface NotificationContent {
  name: string;
  title: string;
  // Each entry is one paragraph of the email.
  paragraphs: string[];
}

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly gmail;

  constructor(private readonly configService: ConfigService) {
    const oauth2Client = new google.auth.OAuth2(
      this.configService.getOrThrow<string>('GOOGLE_CLIENT_ID'),
      this.configService.getOrThrow<string>('GOOGLE_CLIENT_SECRET'),
    );

    oauth2Client.setCredentials({
      refresh_token: this.configService.getOrThrow<string>(
        'GOOGLE_REFRESH_TOKEN',
      ),
    });

    this.gmail = google.gmail({
      version: 'v1',
      auth: oauth2Client,
    });
  }

  private async sendOtpEmail(
    email: string,
    subject: string,
    context: Record<string, string>,
  ): Promise<void> {
    const html = await ejs.renderFile(
      join(__dirname, 'template', 'otp.ejs'),
      context,
    );
    await this._send(email, subject, html);
  }

  // A short message without a code, e.g. "your application was accepted".
  async sendNotification(
    email: string,
    subject: string,
    content: NotificationContent,
  ): Promise<void> {
    const paragraphs = content.paragraphs
      .map((p) => `<p style="margin:0 0 12px;line-height:1.6">${escapeHtml(p)}</p>`)
      .join('');
    const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#1f2937">
<h2 style="color:#4f46e5;margin-bottom:16px">${escapeHtml(content.title)}</h2>
<p style="margin:0 0 12px">Hi ${escapeHtml(content.name)},</p>
${paragraphs}
<p style="margin-top:24px;color:#6b7280">CodeBridge Gaza</p>
</div>`;
    await this._send(email, subject, html);
  }

  private async _send(email: string, subject: string, html: string): Promise<void> {
    try {
      const fromEmail = this.configService.getOrThrow<string>('MAIL_USER');

      const message = [
        `From: CodeBridge Gaza <${fromEmail}>`,
        `To: ${email}`,
        // Encoded so a subject with Arabic text arrives intact.
        `Subject: =?UTF-8?B?${Buffer.from(subject, 'utf-8').toString('base64')}?=`,
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        Buffer.from(html, 'utf-8').toString('base64'),
      ].join('\r\n');

      const raw = Buffer.from(message).toString('base64url');

      const response = await this.gmail.users.messages.send({
        userId: 'me',
        requestBody: { raw },
      });

      this.logger.log(`Email sent successfully. ID: ${response.data.id}`);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);

      this.logger.error(`Failed to send email to ${email}: ${message}`);

      // A clear 503 for the website instead of a bare 500.
      throw new ServiceUnavailableException(
        'We could not send the email right now. Please try again in a few minutes.',
      );
    }
  }

  async sendVerficationOtp(
    email: string,
    otp: string,
    name: string,
  ): Promise<void> {
    await this.sendOtpEmail(email, 'Your Account Activation Code', {
      name,
      code: otp,
      title: 'Verify your email',
      message:
        'Welcome to CodeBridge Gaza! Use the code below to confirm your email address and activate your account.',
      expiresInMinutes: '5 min',
    });
  }

  async sendResetPasswordOtp(
    email: string,
    otp: string,
    name: string,
  ): Promise<void> {
    await this.sendOtpEmail(email, 'Your Password Reset Code', {
      name,
      code: otp,
      title: 'Reset Your Password',
      message:
        'We received a request to reset your CodeBridge Gaza password. Use the code below to choose a new password. If you did not request this, you can safely ignore this email.',
      expiresInMinutes: '5 min',
    });
  }
}
