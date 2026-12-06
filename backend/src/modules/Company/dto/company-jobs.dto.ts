import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsDate,
  IsEnum,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import {
  EmploymentType,
  JobApprovalStatus,
  JobExperienceLevel,
  JobStatus,
} from '../../../common/enums/index.js';

// Trims text; an empty value (e.g. ?status=) counts as not sent.
const trim = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const text = value.trim();
  return text === '' ? undefined : text;
};

// Trims every skill, drops empty ones and removes duplicates (ignoring case).
const cleanSkills = ({ value }: { value: unknown }) => {
  if (typeof value === 'string') value = [value];
  if (!Array.isArray(value)) return value;
  const seen = new Set<string>();
  const result: unknown[] = [];
  for (const item of value) {
    if (typeof item !== 'string') {
      result.push(item);
      continue;
    }
    const text = item.trim();
    if (!text || seen.has(text.toLowerCase())) continue;
    seen.add(text.toLowerCase());
    result.push(text);
  }
  return result;
};

export class CreateJobDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  location: string;

  @IsEnum(EmploymentType, {
    message: `employmentType must be one of: ${Object.values(EmploymentType).join(', ')}`,
  })
  employmentType: EmploymentType;

  @IsOptional()
  @IsEnum(JobExperienceLevel, {
    message: `experienceLevel must be one of: ${Object.values(JobExperienceLevel).join(', ')}`,
  })
  experienceLevel?: JobExperienceLevel;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  salaryRange?: string;

  @Transform(trim)
  @IsString()
  @MinLength(20, { message: 'description must be at least 20 characters' })
  @MaxLength(5000)
  description: string;

  @IsOptional()
  @Transform(cleanSkills)
  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  @MaxLength(50, { each: true })
  requiredSkills?: string[];

  // Last day people can apply, e.g. 2026-12-31. Must be in the future.
  @IsOptional()
  @Type(() => Date)
  @IsDate({ message: 'applicationDeadline must be a valid date, e.g. 2026-12-31' })
  applicationDeadline?: Date;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1000)
  openings?: number;

}

// Every field is optional when editing.
export class UpdateJobDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(150)
  title?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(150)
  location?: string;

  @IsOptional()
  @IsEnum(EmploymentType, {
    message: `employmentType must be one of: ${Object.values(EmploymentType).join(', ')}`,
  })
  employmentType?: EmploymentType;

  @IsOptional()
  @IsEnum(JobExperienceLevel, {
    message: `experienceLevel must be one of: ${Object.values(JobExperienceLevel).join(', ')}`,
  })
  experienceLevel?: JobExperienceLevel;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  salaryRange?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MinLength(20, { message: 'description must be at least 20 characters' })
  @MaxLength(5000)
  description?: string;

  @IsOptional()
  @Transform(cleanSkills)
  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  @MaxLength(50, { each: true })
  requiredSkills?: string[];

  @IsOptional()
  @Type(() => Date)
  @IsDate({ message: 'applicationDeadline must be a valid date, e.g. 2026-12-31' })
  applicationDeadline?: Date;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1000)
  openings?: number;
}

export class UpdateJobStatusDto {
  @IsEnum(JobStatus, {
    message: `status must be one of: ${Object.values(JobStatus).join(', ')}`,
  })
  status: JobStatus;
}

export const JOB_SORTS = ['newest', 'oldest', 'title'] as const;
export type JobSort = (typeof JOB_SORTS)[number];

export class QueryCompanyJobsDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @Transform(trim)
  @IsEnum(JobApprovalStatus, {
    message: `approvalStatus must be one of: ${Object.values(JobApprovalStatus).join(', ')}`,
  })
  approvalStatus?: JobApprovalStatus;

  @IsOptional()
  @Transform(trim)
  @IsEnum(JobStatus, {
    message: `status must be one of: ${Object.values(JobStatus).join(', ')}`,
  })
  status?: JobStatus;

  @IsOptional()
  @Transform(trim)
  @IsIn(JOB_SORTS, { message: `sort must be one of: ${JOB_SORTS.join(', ')}` })
  sort?: JobSort;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;
}
