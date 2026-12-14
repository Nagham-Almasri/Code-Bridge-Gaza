import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { AccountStatus } from '../../../common/enums/index.js';

// Trims text; an empty value (e.g. ?status=) counts as not sent.
const trim = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const text = value.trim();
  return text === '' ? undefined : text;
};

// "true"/"false" from the query string; anything else is left for the validator.
const toBoolean = ({ value }: { value: unknown }) => {
  if (value === 'true' || value === true) return true;
  if (value === 'false' || value === false) return false;
  return value === '' ? undefined : value;
};

export const COMPANY_SORTS = ['newest', 'oldest', 'name'] as const;
export type CompanySort = (typeof COMPANY_SORTS)[number];

export class AdminQueryCompaniesDto {
  // Matches company name, email or address (ignoring case).
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @Transform(trim)
  @IsEnum(AccountStatus, {
    message: `status must be one of: ${Object.values(AccountStatus).join(', ')}`,
  })
  status?: AccountStatus;

  // true: verified by the admin, false: not verified yet.
  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean({ message: 'verified must be true or false' })
  verified?: boolean;

  @IsOptional()
  @Transform(trim)
  @IsIn(COMPANY_SORTS, { message: `sort must be one of: ${COMPANY_SORTS.join(', ')}` })
  sort?: CompanySort;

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

export class UpdateCompanyStatusDto {
  @IsEnum(AccountStatus, {
    message: `status must be one of: ${Object.values(AccountStatus).join(', ')}`,
  })
  status: AccountStatus;
}

export class VerifyCompanyDto {
  @IsBoolean({ message: 'verified must be true or false' })
  verified: boolean;
}
