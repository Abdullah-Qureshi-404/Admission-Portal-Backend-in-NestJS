import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Auth } from '../shared/entities/auth.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PasswordDto } from './dto/passwod.dto';
import { ForgetPasswordDto } from './dto/forgetPassword.dto';
import { generateOTP, sendMail } from './helper';
import { TokenDto } from './dto/verifyOTP.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Auth) private readonly userRepo: Repository<Auth>,
    private jwt: JwtService,
  ) {}

  async createUser(createAuthDto: CreateAuthDto): Promise<any> {
    try {
      const { username, email, password, role } = createAuthDto;

      const isUserExist = await this.userRepo.findOne({ where: { email } });

      if (isUserExist) {
        throw new HttpException(
          {
            error: 'This user already exist',
          },
          HttpStatus.BAD_REQUEST,
        );
      }

      const hashPassword = await bcrypt.hash(password, 10);

      const user = this.userRepo.create({
        username,
        email,
        password: hashPassword,
        role,
      });

      await this.userRepo.save(user);

      return 'User has been created successfully';
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async signin(createAuthDto: CreateAuthDto): Promise<any> {
    const { email, password } = createAuthDto;
    try {
      const user = await this.userRepo.findOne({ where: { email } });

      if (!user) {
        throw new HttpException(
          {
            error: 'This user does not exist',
          },
          HttpStatus.NOT_FOUND,
        );
      }

      const matchedPassword = await bcrypt.compare(password, user.password);

      if (!matchedPassword) {
        throw new HttpException(
          {
            error: 'Incorrect password',
          },
          HttpStatus.UNAUTHORIZED,
        );
      }

      const token = this.jwt.sign({ email, id: user.id, role: user.role });

      if (!token) {
        throw new HttpException(
          {
            error: 'Token does not Exist',
          },
          HttpStatus.NOT_FOUND,
        );
      }

      return {
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          role: user.role,
        },
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async resetPassword(passwordDto: PasswordDto, userAuth: Auth): Promise<any> {
    try {
      const { oldPassword, newPassword, confirmPassword } = passwordDto;

      const user = await this.userRepo.findOne({
        where: { email: userAuth.email },
      });
      if (!user) {
        throw new HttpException(
          { error: 'User not found' },
          HttpStatus.NOT_FOUND,
        );
      }

      const correct = await bcrypt.compare(oldPassword, user.password);

      if (!correct) {
        throw new HttpException(
          {
            error: 'Your old password is incorrect',
          },
          HttpStatus.NOT_ACCEPTABLE,
        );
      }

      if (newPassword !== confirmPassword) {
        throw new HttpException(
          {
            error: 'Your New Password does not match with Confirm Password',
          },
          HttpStatus.BAD_REQUEST,
        );
      }

      const hashPassword = await bcrypt.hash(newPassword, 10);

      user.password = hashPassword;
      await this.userRepo.save(user);
      return {
        message: 'Password updated successfully',
        user: {
          username: user.username,
          email: user.email,
          role: user.role,
        },
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async forgetPassword(forgetPasswordDto: ForgetPasswordDto): Promise<any> {
    try {
      const { email } = forgetPasswordDto;

      const user = await this.userRepo.findOne({ where: { email } });

      if (!user) {
        throw new HttpException(
          {
            error: 'User with email does not exist',
          },
          HttpStatus.NOT_FOUND,
        );
      }

      const otp = generateOTP();

      const token = await this.jwt.sign(
        { email, id: user.id, otp },
        {
          secret: process.env.SECRET_KEY,
          expiresIn: '1h',
        },
      );

      await sendMail(email, otp);

      return {
        message: 'OTP send at you Email',
        token,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async verifyOTP(tokenDto: TokenDto, token: string): Promise<string> {
    try {
      const decoded = await this.jwt.verify(token, {
        secret: process.env.SECRET_KEY,
      });

      if (tokenDto.otp !== decoded.otp) {
        throw new HttpException(
          {
            error: 'Invalid OTP',
          },
          HttpStatus.NOT_FOUND,
        );
      }

      if (tokenDto.newPassword !== tokenDto.confirmPassword) {
        throw new HttpException(
          {
            error: 'Your New Password does not match with Confirm Password',
          },
          HttpStatus.BAD_REQUEST,
        );
      }

      const user = await this.userRepo.findOne({
        where: { email: decoded.email },
      });

      if (!user) {
        throw new HttpException(
          {
            error: 'User with email does not exist',
          },
          HttpStatus.NOT_FOUND,
        );
      }
      const hashedPassword = await bcrypt.hash(tokenDto.confirmPassword, 10);
      user.password = hashedPassword;

      await this.userRepo.save(user);

      return 'Password Reset Successfully';
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
