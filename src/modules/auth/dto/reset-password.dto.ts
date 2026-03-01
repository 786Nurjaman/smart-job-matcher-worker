import { IsNotEmpty, Matches, MaxLength, MinLength } from 'class-validator';
import { Match } from '../../../core/validators/index';

export class ResetPasswordDto {
  @IsNotEmpty({ message: 'Security key should not be empty' })
  security_key: string;

  @IsNotEmpty({ message: 'Password should not be empty' })
  @MinLength(8, {
    message: 'Password must be longer than or equal to 8 characters',
  })
  @MaxLength(16, {
    message: 'Password must be shorter than or equal to 16 characters',
  })
  @Matches(
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])[A-Za-z\d!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]{8,16}$/,
    {
      message:
        'Password must be between 8 and 16 characters in length, and must contain at least one uppercase letter (A-Z), ' +
        'one lowercase letter (a-z), one numeric digit (0-9), and one special character (e.g., @, #, -, _.).',
    }
  )
  password: string;

  @IsNotEmpty({ message: 'Confirm password should not be empty' })
  @Match('password', {
    message: 'Your password and confirm password do not match.',
  })
  @MinLength(8, {
    message: 'Confirm password must be longer than or equal to 8 characters',
  })
  @MaxLength(16, {
    message: 'Confirm password must be shorter than or equal to 16 characters',
  })
  confirm_password: string;
}
