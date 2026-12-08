import { compare, hash } from './hash.js';
import { createOtp, OTP_EXPIRY_MINUTES } from './otp.js';

// A low cost keeps the tests fast; production uses the SALT from .env.
beforeAll(() => {
  process.env.SALT = '4';
});

describe('hash / compare', () => {
  it('never stores the plain text and verifies the right one only', async () => {
    const hashed = await hash('my-password');
    expect(hashed).not.toContain('my-password');
    expect(await compare('my-password', hashed)).toBe(true);
    expect(await compare('other-password', hashed)).toBe(false);
  });
});

describe('createOtp', () => {
  it('makes a 6 digit code, stores only its hash, and expires in a few minutes', async () => {
    const before = Date.now();
    const { otp, hashedOtp, expiresAt } = await createOtp();

    expect(otp).toMatch(/^\d{6}$/);
    expect(hashedOtp).not.toBe(otp);
    expect(await compare(otp, hashedOtp)).toBe(true);

    const minutes = (expiresAt.getTime() - before) / 60_000;
    expect(minutes).toBeGreaterThan(OTP_EXPIRY_MINUTES - 0.1);
    expect(minutes).toBeLessThan(OTP_EXPIRY_MINUTES + 0.1);
  });
});
