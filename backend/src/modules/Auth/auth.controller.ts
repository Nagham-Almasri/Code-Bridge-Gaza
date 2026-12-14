import {
  Body,
  Controller,
  HttpCode,
  Patch,
  Post,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { VerifyEmailDto } from './dto/verify.email.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { ChangePasswordDto, ResetPasswordDto } from './dto/reset-password.dto.js';
import { ResendOtpDto } from './dto/resend.otp.dto.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { EmailThrottlerGuard } from '../../common/guards/email-throttler.guard.js';
import { SkipThrottle } from '@nestjs/throttler';

// Login, register and the email-code routes allow 5 tries a minute per email (429 after that).
@UseGuards(EmailThrottlerGuard)
@Controller('auth')
export class AuthController {
  constructor(private readonly _authService: AuthService) {}
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    const user = await this._authService.register(registerDto);
    return {
      success: true,
      message: 'Done',
      results: user,
    };
  }
  @Post('login')
  @HttpCode(200)
  login(@Body() dto: LoginDto) {
    return this._authService.login(dto);
  }
  @Post('verify-email')
  @HttpCode(200)
  async verfiyEmail(@Body() verifyEmailDto: VerifyEmailDto) {
    return await this._authService.verifyEmail(verifyEmailDto);
  }
  @Post('forget-password')
  @HttpCode(200)
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this._authService.forgotPassword(dto);
  }

  @Post('reset-password')
  @HttpCode(200)
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this._authService.resetPassword(dto);
  }

  @Post('resend-otp')
  @HttpCode(200)
  async resendOtp(@Body() resendOtpDto: ResendOtpDto) {
    return await this._authService.resendOtp(resendOtpDto);
  }
  // Any logged-in account (user, company or admin).
  @SkipThrottle()
  @UseGuards(AuthGuard)
  @Patch('change-password')
  changePassword(@Req() req: any, @Body() dto: ChangePasswordDto) {
    return this._authService.changePassword(req.account, dto);
  }

  @SkipThrottle()
  @UseGuards(AuthGuard)
  @Get('me')
  me(@Req() req: any) {
    return { success: true, results: toSafeAccount(req.account) };
  }
}

// AuthGuard puts the signed-in account on req.account; strip secrets before returning it.
const SECRET_FIELDS = [
  'password',
  'refreshTokenHash',
  'confirmEmailOtp',
  'emailOtpExpiresAt',
  'resetPasswordOtp',
  'resetPasswordOtpExpiresAt',
  'profileImagePublicId',
];

function toSafeAccount(account: any) {
  if (!account) return null;
  const data = typeof account.toObject === 'function' ? account.toObject() : { ...account };
  for (const field of SECRET_FIELDS) delete data[field];
  return data;
}
