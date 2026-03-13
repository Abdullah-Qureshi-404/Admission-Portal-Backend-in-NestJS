import { IsEmail, IsEnum, IsString, IsStrongPassword } from 'class-validator';
import { Role } from '../roles/roles.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAuthDto {
  @ApiProperty({ description: 'The name of he user', example: 'Abdullah' })
  @IsString()
  username: string;

  @ApiProperty({
    description: 'The valid email of he user',
    example: 'abdullah@gmail.com',
  })
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'The Password of he user', example: '12345' })
  @IsString()
  @IsStrongPassword()
  password: string;

  @ApiProperty({ description: 'The Role of he user', example: 'Admin /User' })
  @IsEnum(Role)
  role: Role;
}
