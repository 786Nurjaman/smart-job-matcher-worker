import { IsNotEmpty, IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateProjectModuleDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsNumber()
  parent_id?: number;
}
