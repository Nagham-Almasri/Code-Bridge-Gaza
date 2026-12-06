import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { AdminQueryUsersDto, UpdateUserStatusDto } from './admin-users.dto.js';
import { SkillDto, UpdateProfileDto } from './update-profile.dto.js';

const invalidFields = (type: new () => object, data: object) =>
  validateSync(plainToInstance(type, data), { whitelist: true }).map((e) => e.property);

describe('UpdateProfileDto', () => {
  it('accepts the career fields', () => {
    expect(
      invalidFields(UpdateProfileDto, {
        jobTitle: 'Frontend Developer',
        experienceLevel: 'junior',
        phone: '+970 59-123-4567',
        location: 'Gaza',
        careerInterests: ['Frontend'],
        skills: ['React', 'Node.js'],
      }),
    ).toEqual([]);
  });

  it('turns a single skill into a list and removes duplicates', () => {
    expect(plainToInstance(UpdateProfileDto, { skills: 'React' }).skills).toEqual(['React']);
    expect(plainToInstance(UpdateProfileDto, { skills: ['React', ' react ', ''] }).skills).toEqual(['React']);
  });

  it.each([
    ['unknown experience level', { experienceLevel: 'expert' }, 'experienceLevel'],
    ['phone that is not a number', { phone: 'call me' }, 'phone'],
    ['skill that is not text', { skills: ['ok', 5] }, 'skills'],
    ['more than 50 skills', { skills: Array.from({ length: 51 }, (_, i) => `skill${i}`) }, 'skills'],
  ])('rejects %s', (_name, data, field) => {
    expect(invalidFields(UpdateProfileDto, data)).toContain(field);
  });
});

describe('SkillDto', () => {
  it('trims the skill and rejects a blank one', () => {
    expect(plainToInstance(SkillDto, { skill: '  Docker ' }).skill).toBe('Docker');
    expect(invalidFields(SkillDto, { skill: '   ' })).toContain('skill');
  });
});

describe('AdminQueryUsersDto', () => {
  it('treats empty values as not sent', () => {
    const query = { search: '', status: '', major: '', sort: 'newest', page: '1', limit: '10' };
    expect(invalidFields(AdminQueryUsersDto, query)).toEqual([]);
  });

  it('rejects unknown filters and a page size above 100', () => {
    expect(invalidFields(AdminQueryUsersDto, { status: 'banned' })).toContain('status');
    expect(invalidFields(AdminQueryUsersDto, { sort: 'random' })).toContain('sort');
    expect(invalidFields(AdminQueryUsersDto, { limit: '500' })).toContain('limit');
  });
});

describe('UpdateUserStatusDto', () => {
  it('accepts active and paused only', () => {
    expect(invalidFields(UpdateUserStatusDto, { status: 'paused' })).toEqual([]);
    expect(invalidFields(UpdateUserStatusDto, { status: 'active' })).toEqual([]);
    expect(invalidFields(UpdateUserStatusDto, { status: 'banned' })).toContain('status');
    expect(invalidFields(UpdateUserStatusDto, { status: '' })).toContain('status');
  });
});
