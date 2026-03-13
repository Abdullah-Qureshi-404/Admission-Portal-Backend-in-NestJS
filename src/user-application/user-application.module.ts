import { Module } from '@nestjs/common';
import { UserApplicationService } from './user-application.service';
import { UserApplicationController } from './user-application.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserApplication } from '../shared/entities/user-application.entity';
import { AuthModule } from 'src/auth/auth.module';
import { DegreeModule } from 'src/degree/degree.module';
import { Degree } from 'src/shared/entities/degree.entity';
import { AuthGuard } from 'src/auth/auth.guard';

@Module({
  imports:[TypeOrmModule.forFeature([UserApplication,Degree]), AuthModule , DegreeModule],
  controllers: [UserApplicationController],
  providers: [UserApplicationService],
})
export class UserApplicationModule {}
