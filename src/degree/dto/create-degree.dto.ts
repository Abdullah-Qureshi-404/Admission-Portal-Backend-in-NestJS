import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateDegreeDto {
  @ApiProperty({
    description: 'This will be auto generated',
  })
  @IsString()
  @IsNotEmpty()
  id: string;

  @ApiProperty({
    description: 'The name of the degree',
    example: 'Software Engineering',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'The merit of the degree n which admission are closed',
    example: '80%',
  })
  @IsString()
  @IsNotEmpty()
  merit_criteria: number;
}
