import { IsEnum, IsString } from 'class-validator';
import { Role } from '../roles/roles.enum';
import { ApiProperty } from '@nestjs/swagger';

export class PasswordDto {
  @ApiProperty({
    description: 'Your old password that you want to change',
  })
  @IsString()
  oldPassword: string;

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
