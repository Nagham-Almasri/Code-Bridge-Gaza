import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { EmailThrottlerGuard } from './email-throttler.guard.js';

// getTracker does not use the injected services, so a bare instance is enough.
const guard = Object.create(EmailThrottlerGuard.prototype) as EmailThrottlerGuard;
const track = (req: object) => (guard as any).getTracker(req) as Promise<string>;

describe('EmailThrottlerGuard', () => {
  it('counts per email, ignoring case and spaces', async () => {
    expect(await track({ ip: '1.1.1.1', body: { email: ' Lina@Mail.com ' } })).toBe('email:lina@mail.com');
    expect(await track({ ip: '2.2.2.2', body: { email: 'lina@mail.com' } })).toBe('email:lina@mail.com');
  });

  it('falls back to the IP when there is no email', async () => {
    expect(await track({ ip: '1.1.1.1', body: {} })).toBe('ip:1.1.1.1');
    expect(await track({ ip: '1.1.1.1' })).toBe('ip:1.1.1.1');
  });
});
