import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreatePermissionDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsNumber()
  project_module_id: number;
}
