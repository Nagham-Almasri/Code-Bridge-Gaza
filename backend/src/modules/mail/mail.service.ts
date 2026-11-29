import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { google } from 'googleapis';
import ejs from 'ejs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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
    try {
      const html = await ejs.renderFile(
        join(__dirname, 'template', 'otp.ejs'),
        context,
      );

      const fromEmail = this.configService.getOrThrow<string>('MAIL_USER');

      const message = [
        `From: CodeBridge Gaza <${fromEmail}>`,
        `To: ${email}`,
        `Subject: ${subject}`,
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

      throw error;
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
