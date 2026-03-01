import {
  IsOptional,
  IsString,
  IsInt,
  IsEnum,
  IsNotEmpty,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { EXPORT_TYPE } from '../../../core/constants';

export class ExportActivitiesDto {
  @IsNotEmpty({ message: 'Export type is required' })
  @IsEnum(EXPORT_TYPE, {
    message: 'Format must be one of: `csv`, `excel`, `pdf`',
  })
  type: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  user_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  practice_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  subscription_plan_id?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  specialisation_id?: number;

  @IsOptional()
  @IsString()
  action?: string;

  @IsOptional()
  @IsString()
  first_name?: string;

  @IsOptional()
  @IsString()
  last_name?: string;

  @IsOptional()
  @IsString()
  role?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  previous_value?: string;

  @IsOptional()
  @IsString()
  field_name?: string;

  @IsOptional()
  @IsString()
  current_value?: string;

  @IsOptional()
  @IsString()
  from_date?: string;

  @IsOptional()
  @IsString()
  to_date?: string;

  @IsOptional()
  @IsString()
  sort?: string;

  @IsOptional()
  @IsString()
  search?: string;
}
