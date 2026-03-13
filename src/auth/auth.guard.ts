import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { Auth } from '../shared/entities/auth.entity';
import { InjectRepository } from '@nestjs/typeorm';
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private jwt: JwtService,
    @InjectRepository(Auth) private userRepo: Repository<Auth>,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      const req = context.switchToHttp().getRequest();
      const authHeader = req.headers['authorization'];

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new HttpException(
          { error: 'Issue in Auth Header' },
          HttpStatus.NOT_FOUND,
        );
      }

      const token = authHeader.split(' ')[1];

      const payload = this.jwt.verify(token, {
        secret: process.env.SECRET_KEY,
      });

      const user = await this.userRepo.findOne({where:{email:payload.email}});

      if (!user) {
        throw new HttpException(
          { error: 'User not Found' },
          HttpStatus.NOT_FOUND,
        );
      }

      req.user = user;

      return true;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
