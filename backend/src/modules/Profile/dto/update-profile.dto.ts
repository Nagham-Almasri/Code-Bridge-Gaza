import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ExperienceLevel } from '../../../common/enums/index.js';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

// Trims every item, drops empty ones and removes duplicates (ignoring case),
// so ["React", " react ", ""] becomes ["React"]. A single string is treated
// as a one-item list, so "React" becomes ["React"].
export const cleanList = ({ value }: { value: unknown }) => {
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

export const MAX_SKILLS = 50;
export const MAX_SKILL_LENGTH = 50;

export class UpdateProfileDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  fullName?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  major?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  bio?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  jobTitle?: string;

  @IsOptional()
  @IsEnum(ExperienceLevel, {
    message: `experienceLevel must be one of: ${Object.values(ExperienceLevel).join(', ')}`,
  })
  experienceLevel?: ExperienceLevel;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @Matches(/^\+?[0-9\s-]{7,20}$/, {
    message: 'phone must contain 7-20 digits and may start with +',
  })
  phone?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  location?: string;

  // Replaces the whole skills list. To add, rename or remove one skill,
  // use the /profile/me/skills endpoints instead.
  @IsOptional()
  @Transform(cleanList)
  @IsArray()
  @ArrayMaxSize(MAX_SKILLS)
  @IsString({ each: true })
  @MaxLength(MAX_SKILL_LENGTH, { each: true })
  skills?: string[];

  @IsOptional()
  @Transform(cleanList)
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  @MaxLength(60, { each: true })
  careerInterests?: string[];
}

export class SkillDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(MAX_SKILL_LENGTH)
  skill: string;
}
