import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import {
  AdminQueryCompaniesDto,
  UpdateCompanyStatusDto,
  VerifyCompanyDto,
} from './admin-companies.dto.js';
import { QueryCompanyApplicationsDto } from '../../Application/dto/updateApplication.dto.js';
import { ChangePasswordDto } from '../../Auth/dto/reset-password.dto.js';

const invalidFields = (type: new () => object, data: object) =>
  validateSync(plainToInstance(type, data)).map((e) => e.property);

describe('AdminQueryCompaniesDto', () => {
  it('reads verified=true/false from the query string', () => {
    expect(plainToInstance(AdminQueryCompaniesDto, { verified: 'true' }).verified).toBe(true);
    expect(plainToInstance(AdminQueryCompaniesDto, { verified: 'false' }).verified).toBe(false);
    expect(invalidFields(AdminQueryCompaniesDto, { verified: 'yes' })).toEqual(['verified']);
  });

  it('treats empty query values as not sent', () => {
    expect(invalidFields(AdminQueryCompaniesDto, { status: '', search: ' ', verified: '' })).toEqual([]);
  });

  it('rejects an unknown status or sort', () => {
    expect(invalidFields(AdminQueryCompaniesDto, { status: 'banned', sort: 'size' })).toEqual([
      'status',
      'sort',
    ]);
  });
});

describe('company status and verify bodies', () => {
  it('accepts active/paused only', () => {
    expect(invalidFields(UpdateCompanyStatusDto, { status: 'paused' })).toEqual([]);
    expect(invalidFields(UpdateCompanyStatusDto, { status: 'deleted' })).toEqual(['status']);
  });

  it('needs a real boolean to verify', () => {
    expect(invalidFields(VerifyCompanyDto, { verified: true })).toEqual([]);
    expect(invalidFields(VerifyCompanyDto, { verified: 'true' })).toEqual(['verified']);
  });
});

describe('QueryCompanyApplicationsDto', () => {
  it('checks the job id and status', () => {
    expect(invalidFields(QueryCompanyApplicationsDto, { jobId: '6b205f67310e232847af033d' })).toEqual([]);
    expect(invalidFields(QueryCompanyApplicationsDto, { jobId: 'abc', status: 'maybe' })).toEqual([
      'status',
      'jobId',
    ]);
  });
});

describe('ChangePasswordDto', () => {
  it('needs the current password and a matching new one of 8+ characters', () => {
    const ok = { currentPassword: 'old', newPassword: 'NewPassw0rd', confirmPassword: 'NewPassw0rd' };
    expect(invalidFields(ChangePasswordDto, ok)).toEqual([]);
    expect(invalidFields(ChangePasswordDto, { ...ok, currentPassword: '' })).toEqual(['currentPassword']);
    expect(invalidFields(ChangePasswordDto, { ...ok, newPassword: 'short', confirmPassword: 'short' })).toEqual([
      'newPassword',
    ]);
    expect(invalidFields(ChangePasswordDto, { ...ok, confirmPassword: 'other' })).toEqual([
      'confirmPassword',
    ]);
  });
});
