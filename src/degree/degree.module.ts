import { Module } from '@nestjs/common';
import { DegreeService } from './degree.service';
import { DegreeController } from './degree.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Degree } from '../shared/entities/degree.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Degree]) , AuthModule],
  controllers: [DegreeController],
  providers: [DegreeService],
  exports: [DegreeService ,TypeOrmModule],
})
export class DegreeModule {}
