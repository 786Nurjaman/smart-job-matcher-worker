import { IsNotEmpty, IsNumber, MinLength } from 'class-validator';
import { Match } from '../../../core/validators';

export class ChangePasswordDto {
  @IsNotEmpty()
  @IsNumber()
  id: number;

  @IsNotEmpty({ message: 'Current password should not be empty' })
  current_password: string;

  @IsNotEmpty({ message: 'Password should not be empty' })
  @MinLength(8, {
    message: 'Password must be longer than or equal to 8 characters',
  })
  password: string;

  @IsNotEmpty({ message: 'Confirm password should not be empty' })
  @Match('password', {
    message: 'Your password and confirm password do not match.',
  })
  @MinLength(8, {
    message: 'Confirm password must be longer than or equal to 8 characters',
  })
  confirm_password: string;
}
