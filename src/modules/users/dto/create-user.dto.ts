import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsEmail,
  IsIn,
  IsNumber,
} from 'class-validator';
import { ROLE } from '../../../core/constants';

export class CreateUserDto {
  @IsOptional()
  @IsString()
  first_name: string;

  @IsOptional()
  @IsString()
  last_name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsOptional()
  phone?: string;

  @IsOptional()
  password?: string;

  @IsNotEmpty()
  @IsString()
  @IsIn([ROLE.ADMIN, ROLE.STAFF])
  role_id: number;

  @IsOptional()
  @IsNumber()
  workspace_id?: number;
}
