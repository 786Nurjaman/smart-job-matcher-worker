import { IsNotEmpty } from 'class-validator';

export class CheckForgotPasswordSecurityKeyDto {
  @IsNotEmpty({ message: 'Security key should not be empty' })
  security_key: string;
}
