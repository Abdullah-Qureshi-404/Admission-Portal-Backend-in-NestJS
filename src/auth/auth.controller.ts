import { Controller, Post, Body, UseGuards, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { PasswordDto } from './dto/passwod.dto';
import { AuthGuard } from './auth.guard';
import { GetUser } from './getUser.decorator';
import { Auth } from '../shared/entities/auth.entity';
import { ForgetPasswordDto } from './dto/forgetPassword.dto';
import { TokenDto } from './dto/verifyOTP.dto';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@ApiBearerAuth()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/signup')
  @ApiOperation({ summary: 'User and admin will Register here' })
  @ApiResponse({ status: 200, description: 'Registered Successfully' })
  @ApiResponse({
    status: 400,
    description: 'Invalid input or user already exists',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error during registration',
  })
  @ApiBody({ type: CreateAuthDto })
  signup(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.createUser(createAuthDto);
  }

  @Post('/signin')
  @ApiOperation({ summary: 'Login here' })
  @ApiResponse({ status: 200, description: 'Login Successfully' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error during login',
  })
  @ApiBody({ type: CreateAuthDto })
  signin(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.signin(createAuthDto);
  }

  @UseGuards(AuthGuard)
  @Post('/resetPassword')
  @ApiOperation({ summary: 'Reset password for logged-in user' })
  @ApiResponse({ status: 200, description: 'Password reset successfully' })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized. Token missing or invalid',
  })
  @ApiResponse({ status: 400, description: 'Invalid password input' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error during password reset',
  })
  @ApiBody({ type: PasswordDto })
  resetPassword(@Body() passwordDto: PasswordDto, @GetUser() user: Auth) {
    return this.authService.resetPassword(passwordDto, user);
  }

  @Post('/forgetPassword')
  @ApiOperation({ summary: 'Send reset password OTP to user email' })
  @ApiResponse({ status: 200, description: 'OTP sent to email successfully' })
  @ApiResponse({ status: 400, description: 'Email not registered' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error while sending OTP',
  })
  @ApiBody({ type: ForgetPasswordDto })
  forgetPassword(@Body() forgetPasswordDto: ForgetPasswordDto) {
    return this.authService.forgetPassword(forgetPasswordDto);
  }

  @Post('/verifyOTP')
  @ApiOperation({ summary: 'Verify OTP for password reset' })
  @ApiResponse({ status: 200, description: 'OTP verified successfully' })
  @ApiResponse({ status: 400, description: 'Invalid or expired OTP' })
  @ApiResponse({
    status: 500,
    description: 'Internal server error during OTP verification',
  })
  @ApiBody({ type: TokenDto })
  verifyOTO(@Body() tokenDto: TokenDto, @Query('token') token: string) {
    return this.authService.verifyOTP(tokenDto, token);
  }
}
