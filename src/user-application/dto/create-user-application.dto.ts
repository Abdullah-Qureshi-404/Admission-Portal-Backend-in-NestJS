import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateUserApplicationDto {
  @ApiProperty({
    description: 'The degree you have selected to enroll yourself',
  })
  @IsString()
  @IsNotEmpty()
  degreeID: string;

  @ApiProperty({ description: 'Metric marks' })
  @IsNumber()
  @IsNotEmpty()
  metric: number;

  @ApiProperty({ description: 'FSC marks' })
  @IsNumber()
  @IsNotEmpty()
  FSC: number;
}
