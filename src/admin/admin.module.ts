import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserApplication } from '../shared/entities/user-application.entity';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthGuard } from 'src/auth/auth.guard';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports:[ TypeOrmModule.forFeature([UserApplication])  , 
JwtModule.register({secret:process.env.SECRET_KEY}) , AuthModule],
  controllers: [AdminController],
  providers: [AdminService , AuthGuard],
})
export class AdminModule {}
