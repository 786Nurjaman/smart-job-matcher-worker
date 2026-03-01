import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class LoginWithGoogleDto {
  @IsNotEmpty()
  token: string;

  @IsOptional()
  @IsString()
  ip: string;
}
