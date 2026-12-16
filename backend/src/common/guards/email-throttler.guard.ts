import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

// Limits login, OTP and password-reset attempts per email address.
// The website calls this API from Vercel's servers, so every visitor shares a
// few IP addresses: limiting by IP alone would block everyone together.
// Counting per email stops someone from guessing one account's password or code.
@Injectable()
export class EmailThrottlerGuard extends ThrottlerGuard {
  protected override async getTracker(req: Record<string, any>): Promise<string> {
    const email = req.body?.email;
    if (typeof email === 'string' && email.trim())
      return `email:${email.trim().toLowerCase()}`;
    return `ip:${req.ip}`;
  }
}
