import { Transform, Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { JobApprovalStatus, JobStatus } from '../../../common/enums/index.js';

// Trims text; an empty value (e.g. ?search=) counts as not sent.
const trim = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const text = value.trim();
  return text === '' ? undefined : text;
};

export class AdminQueryJobsDto {
  @IsOptional()
  @Transform(trim)
  @IsEnum(JobApprovalStatus)
  approvalStatus?: JobApprovalStatus = JobApprovalStatus.PENDING;

  // Open (active) or closed jobs.
  @IsOptional()
  @Transform(trim)
  @IsEnum(JobStatus, {
    message: `status must be one of: ${Object.values(JobStatus).join(', ')}`,
  })
  status?: JobStatus;

  // Matches title, company name, location or a required skill (ignoring case).
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 10;
}
