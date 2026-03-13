import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateUserApplicationDto {
  @ApiProperty({
    description:
      'If you want to change your degree then entered the ID of the degree in which you want to enroll ',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  degreeID?: string;

  @ApiProperty({ description: 'If you want to update Metric marks then add' })
  @IsNumber()
  @IsOptional()
  metric?: number;

  @ApiProperty({ description: 'If you want to update FSC marks then add' })
  @IsNumber()
  @IsNotEmpty()
  FSC?: number;
}
