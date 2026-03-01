import { IsOptional, IsString, IsNumber, IsObject } from 'class-validator';

export class CreateActivityDto {
  @IsOptional()
  @IsString()
  first_name?: string;

  @IsOptional()
  @IsString()
  last_name?: string;

  @IsOptional()
  @IsNumber()
  user_id?: number;

  @IsOptional()
  @IsNumber()
  practice_id?: number;

  @IsOptional()
  @IsString()
  role?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  action?: string;

  @IsOptional()
  @IsString()
  field_name?: string;

  @IsOptional()
  @IsString()
  previous_value?: string;

  @IsOptional()
  @IsString()
  current_value?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsObject()
  meta_information?: Record<string, unknown>;
}
