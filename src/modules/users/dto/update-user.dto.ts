import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(2, { message: 'First name must be at least 2 characters' })
  @ApiProperty({
    description: 'User first name',
    example: 'John',
    required: true,
  })
  first_name?: string;

  @IsOptional()
  @IsString()
  @MinLength(2, { message: 'Last name must be at least 2 characters' })
  @ApiProperty({
    description: 'User last name',
    example: 'Doe',
    required: true,
  })
  last_name?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: 'User phone number',
    example: '1234567890',
    required: false,
  })
  phone?: string;

  @IsNotEmpty()
  @ApiProperty({
    description: 'User email address',
    example: 'john.doe@example.com',
    required: true,
  })
  email: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    description: 'User profile image URL',
    example: 'https://example.com/image.jpg',
    required: false,
  })
  profile_image?: string;
}
