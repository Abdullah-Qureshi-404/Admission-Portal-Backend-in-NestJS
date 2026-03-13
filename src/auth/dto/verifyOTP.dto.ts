import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class TokenDto {
  @ApiProperty({
    description: 'The OTP sent at your given  email',
  })
  @IsString()
  otp: string;

  @ApiProperty({
    description: 'Your new password that you want to update',
  })
  @IsString()
  newPassword: string;

  @ApiProperty({
    description: 'The password that you enter above should be exact same',
  })
  @IsString()
  confirmPassword: string;
}
