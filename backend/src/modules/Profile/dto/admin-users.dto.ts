import { Transform, Type } from 'class-transformer';
import { IsEnum, IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { AccountStatus } from '../../../common/enums/index.js';

// Trims text; an empty value (e.g. ?status=) counts as not sent.
const trim = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const text = value.trim();
  return text === '' ? undefined : text;
};

export const USER_SORTS = ['newest', 'oldest', 'name'] as const;
export type UserSort = (typeof USER_SORTS)[number];

export class AdminQueryUsersDto {
  // Matches name, email, major or job title (ignoring case).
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

  // Exact major, as listed by GET /admin/users/majors (ignoring case).
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  major?: string;

  @IsOptional()
  @Transform(trim)
  @IsIn(USER_SORTS, { message: `sort must be one of: ${USER_SORTS.join(', ')}` })
  sort?: UserSort;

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

export class UpdateUserStatusDto {
  @IsEnum(AccountStatus, {
    message: `status must be one of: ${Object.values(AccountStatus).join(', ')}`,
  })
  status: AccountStatus;
}
