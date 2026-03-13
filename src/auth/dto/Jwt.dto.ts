import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, isString, IsString } from 'class-validator';

export class Payload {
  @ApiProperty({
    description: 'The valid email of he user',
    example: 'abdullah@gmail.com',
  })
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'The ID of he user to save in the payload',
    example: '64321vfkn',
  })
  @IsString()
  id: string;
}
