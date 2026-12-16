import { Transform, Type } from 'class-transformer';
import { IsEnum, IsInt, IsMongoId, IsOptional, Max, Min } from 'class-validator';
import { ApplicationStatus } from '../../../common/enums/index.js';

export class UpdateApplicationStatusDto {
  @IsEnum(ApplicationStatus)
  status: ApplicationStatus;
}

// Trims text; an empty value (e.g. ?status=) counts as not sent.
const trim = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const text = value.trim();
  return text === '' ? undefined : text;
};

// All applications a company received, across its jobs.
export class QueryCompanyApplicationsDto {
  @IsOptional()
  @Transform(trim)
  @IsEnum(ApplicationStatus, {
    message: `status must be one of: ${Object.values(ApplicationStatus).join(', ')}`,
  })
  status?: ApplicationStatus;

  // Only the applications of one job.
  @IsOptional()
  @Transform(trim)
  @IsMongoId({ message: 'jobId must be a valid id' })
  jobId?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}
