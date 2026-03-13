import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ForgetPasswordDto {
  @ApiProperty({
    description: 'The valid email of he user',
    example: 'abdullah@gmail.com',
  })
  @IsString()
  email: string;
}
