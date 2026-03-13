import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { DegreeModule } from './degree/degree.module';
import { UserApplicationModule } from './user-application/user-application.module';
import { ScheduleModule } from '@nestjs/schedule';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'admin123',
      database: 'NestJs Project',
      autoLoadEntities: true,
      synchronize: false,
    }),
    AuthModule,
    DegreeModule,
    UserApplicationModule,
    AdminModule,
  ],

})
export class AppModule {

}
