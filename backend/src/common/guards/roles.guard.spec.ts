import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard.js';
import { AccountRole } from '../enums/index.js';

// A fake request context whose handler requires the given roles.
const run = (required: AccountRole[] | undefined, account?: { role: AccountRole }) => {
  const reflector = { getAllAndOverride: () => required } as unknown as Reflector;
  const context = {
    getHandler: () => ({}),
    getClass: () => ({}),
    switchToHttp: () => ({ getRequest: () => ({ account }) }),
  } as unknown as ExecutionContext;
  return new RolesGuard(reflector).canActivate(context);
};

describe('RolesGuard', () => {
  it('lets everyone in when the route needs no role', () => {
    expect(run(undefined, { role: AccountRole.USER })).toBe(true);
    expect(run([], { role: AccountRole.COMPANY })).toBe(true);
  });

  it('lets in an account that has a required role', () => {
    expect(run([AccountRole.ADMIN], { role: AccountRole.ADMIN })).toBe(true);
    expect(run([AccountRole.USER, AccountRole.ADMIN], { role: AccountRole.ADMIN })).toBe(true);
  });

  it('blocks an account with another role, or no account at all', () => {
    expect(() => run([AccountRole.ADMIN], { role: AccountRole.USER })).toThrow(ForbiddenException);
    expect(() => run([AccountRole.COMPANY], { role: AccountRole.ADMIN })).toThrow(ForbiddenException);
    expect(() => run([AccountRole.USER], undefined)).toThrow(ForbiddenException);
  });
});
