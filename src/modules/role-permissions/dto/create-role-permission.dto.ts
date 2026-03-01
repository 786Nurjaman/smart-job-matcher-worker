import { IsNotEmpty, IsNumber, IsArray, ArrayMinSize } from 'class-validator';

export class CreateRolePermissionDto {
  @IsNotEmpty()
  @IsNumber()
  role_id: number;

  @IsNotEmpty()
  @IsArray()
  @ArrayMinSize(1)
  @IsNumber({}, { each: true })
  permission_ids: number[];
}
