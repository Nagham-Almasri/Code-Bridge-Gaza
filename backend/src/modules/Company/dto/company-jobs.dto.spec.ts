import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import {
  CreateJobDto,
  QueryCompanyJobsDto,
  UpdateJobDto,
  UpdateJobStatusDto,
} from './company-jobs.dto.js';

// Returns the names of the invalid fields (empty when the data is valid).
const invalidFields = (type: new () => object, data: object) =>
  validateSync(plainToInstance(type, data)).map((e) => e.property);

const validJob = {
  title: 'Junior React Developer',
  location: 'Gaza City',
  employmentType: 'full-time',
  description: 'Build and maintain our React web applications.',
};

describe('CreateJobDto', () => {
  it('accepts a minimal job and the full job', () => {
    expect(invalidFields(CreateJobDto, validJob)).toEqual([]);
    expect(
      invalidFields(CreateJobDto, {
        ...validJob,
        experienceLevel: 'entry',
        salaryRange: '$500 - $800',
        requiredSkills: ['React', 'CSS'],
        applicationDeadline: '2099-12-31',
        openings: 2,
      }),
    ).toEqual([]);
  });

  it('trims the title and cleans the skills list', () => {
    const dto = plainToInstance(CreateJobDto, {
      ...validJob,
      title: '  Backend Intern  ',
      requiredSkills: ['React', ' react ', '', 'CSS'],
    });
    expect(dto.title).toBe('Backend Intern');
    expect(dto.requiredSkills).toEqual(['React', 'CSS']);
  });

  it.each([
    ['missing title', { title: undefined }, 'title'],
    ['unknown employment type', { employmentType: 'forever' }, 'employmentType'],
    ['too short description', { description: 'short' }, 'description'],
    ['invalid date', { applicationDeadline: 'soon' }, 'applicationDeadline'],
    ['zero openings', { openings: 0 }, 'openings'],
    ['unknown experience level', { experienceLevel: 'god' }, 'experienceLevel'],
  ])('rejects %s', (_name, change, field) => {
    expect(invalidFields(CreateJobDto, { ...validJob, ...change })).toContain(field);
  });
});

describe('UpdateJobDto', () => {
  it('accepts any subset of fields, including none', () => {
    expect(invalidFields(UpdateJobDto, {})).toEqual([]);
    expect(invalidFields(UpdateJobDto, { salaryRange: '$900' })).toEqual([]);
  });

  it('still validates the fields that are sent', () => {
    expect(invalidFields(UpdateJobDto, { description: 'short' })).toContain('description');
  });
});

describe('UpdateJobStatusDto', () => {
  it('accepts active and closed only', () => {
    expect(invalidFields(UpdateJobStatusDto, { status: 'closed' })).toEqual([]);
    expect(invalidFields(UpdateJobStatusDto, { status: 'active' })).toEqual([]);
    expect(invalidFields(UpdateJobStatusDto, { status: 'paused' })).toContain('status');
  });
});

describe('QueryCompanyJobsDto', () => {
  it('treats empty values as not sent', () => {
    const query = { search: '', approvalStatus: '', status: '', sort: '', page: '1', limit: '10' };
    expect(invalidFields(QueryCompanyJobsDto, query)).toEqual([]);
    expect(plainToInstance(QueryCompanyJobsDto, query).approvalStatus).toBeUndefined();
  });

  it('rejects unknown filters and a page size above 50', () => {
    expect(invalidFields(QueryCompanyJobsDto, { approvalStatus: 'maybe' })).toContain('approvalStatus');
    expect(invalidFields(QueryCompanyJobsDto, { limit: '51' })).toContain('limit');
  });
});
