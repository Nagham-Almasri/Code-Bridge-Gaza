import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User, UserDocument } from '../../DB/models/user.model.js';
import { AccountStatus } from '../../common/enums/index.js';
import { compare } from '../../common/security/hash.js';
import { createOtp } from '../../common/security/otp.js';
import { TokenService } from '../../common/services/token.service.js';

import { MailService } from '../mail/mail.service.js';

import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { VerifyEmailDto } from './dto/verify.email.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { ChangePasswordDto, ResetPasswordDto } from './dto/reset-password.dto.js';
import { ResendOtpDto } from './dto/resend.otp.dto.js';
import { Company, HCompanyDocument } from '../../DB/models/company.model.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly _userModel: Model<UserDocument>,
    @InjectModel(Company.name)
    private readonly _companyModel: Model<HCompanyDocument>,

    private readonly _mailService: MailService,
    private readonly _tokenService: TokenService,
  ) {}
  async findAccountByEmail(email: string) {
    const user = await this._userModel.findOne({ email });
    if (user) return user;
    return this._companyModel.findOne({ email });
  }

  // Register
  async register(registerDto: RegisterDto) {
    // Checks companies too: one email signs in to one account only.
    const existingAccount = await this.findAccountByEmail(
      registerDto.email.toLowerCase().trim(),
    );

    if (existingAccount) {
      throw new ConflictException(
        'An account with this email address already exists',
      );
    }

    const { otp, hashedOtp, expiresAt } = await createOtp();

    const newUser = new this._userModel({
      ...registerDto,
      confirmEmailOtp: hashedOtp,
      emailOtpExpiresAt: expiresAt,
    });

    const savedUser = await newUser.save();

    // The account is saved either way; if the email fails the user can ask
    // for a new code instead of getting an error for an account that exists.
    const emailSent = await this._mailService
      .sendVerficationOtp(savedUser.email, otp, savedUser.fullName)
      .then(() => true)
      .catch(() => false);

    return {
      message: emailSent
        ? 'Account created. Please check your email for the verification code.'
        : 'Account created, but the verification email could not be sent. Use "resend code" to get a new one.',
      emailSent,
      user: {
        id: savedUser._id,
        fullName: savedUser.fullName,
        email: savedUser.email,
        role: savedUser.role,
      },
    };
  }

  // Login
  async login(dto: LoginDto) {
    const account = await this.findAccountByEmail(dto.email.toLowerCase());
    if (!account || !(await compare(dto.password, account.password)))
      throw new UnauthorizedException('Invalid credentials');
    if (!account.confirmEmailAt)
      throw new ForbiddenException('Please confirm your email first');
    if (account.status === AccountStatus.PAUSED) {
      throw new ForbiddenException('Your account is paused');
    }

    const accessToken = await this._tokenService.generateToken(
      account._id,
      account.role,
    );

    return {
      message: 'Login successful',
      accessToken,
      role: account.role,
      // Shown in the website header and welcome banners.
      name: 'companyName' in account ? account.companyName : account.fullName,
    };
  }

  // Verify Email
  async verifyEmail(
    verifyEmailDto: VerifyEmailDto,
  ): Promise<{ message: string; role: string }> {
    const account = await this.findAccountByEmail(
      verifyEmailDto.email.toLowerCase(),
    );

    if (!account) {
      throw new NotFoundException('No Account record match this email address');
    }

    if (account.confirmEmailAt) {
      throw new BadRequestException(
        'This email account has already been confirmed',
      );
    }

    if (
      !account.confirmEmailOtp ||
      !(await compare(verifyEmailDto.otp, account.confirmEmailOtp))
    ) {
      throw new BadRequestException(
        'The verification code provided is incorrect',
      );
    }

    if (!account.emailOtpExpiresAt || new Date() > account.emailOtpExpiresAt) {
      throw new BadRequestException(
        'This verification code has expired. Please request a new one.',
      );
    }

    account.confirmEmailAt = new Date();
    account.confirmEmailOtp = undefined;
    account.emailOtpExpiresAt = undefined;

    await account.save();

    return {
      message: 'Your email address has been successfully verified',
      role: account.role,
    };
  }

  // Forgot Password
  async forgotPassword(dto: ForgotPasswordDto) {
    const genericResponse = {
      message: 'If this email is registered, a reset code has been sent',
    };

    const account = await this.findAccountByEmail(dto.email.toLowerCase());

    if (!account || !account.confirmEmailAt) {
      return genericResponse;
    }

    const { otp, hashedOtp, expiresAt } = await createOtp();

    account.resetPasswordOtp = hashedOtp;
    account.resetPasswordOtpExpiresAt = expiresAt;

    await account.save();
    const accountName =
      'companyName' in account ? account.companyName : account.fullName;
    await this._mailService.sendResetPasswordOtp(
      account.email,
      otp,
      accountName,
    );

    // Same answer as for an unknown email, so the reply never tells
    // whether an address has an account.
    return genericResponse;
  }

  // Reset Password
  async resetPassword(
    dto: ResetPasswordDto,
  ): Promise<{ message: string; role: string }> {
    const account = await this.findAccountByEmail(dto.email.toLowerCase());

    if (
      !account ||
      !account.resetPasswordOtp ||
      !account.resetPasswordOtpExpiresAt ||
      !(await compare(dto.otp, account.resetPasswordOtp)) ||
      new Date() > account.resetPasswordOtpExpiresAt
    ) {
      throw new BadRequestException('Invalid or expired code');
    }

    account.password = dto.newPassword;
    account.resetPasswordOtp = undefined;
    account.resetPasswordOtpExpiresAt = undefined;

    await account.save();

    return {
      message: 'Your password has been reset successfully',
      role: account.role,
    };
  }

  // Change Password (logged in). The account comes from AuthGuard.
  async changePassword(
    account: UserDocument | HCompanyDocument,
    dto: ChangePasswordDto,
  ) {
    if (!(await compare(dto.currentPassword, account.password)))
      throw new BadRequestException('Current password is incorrect');
    if (await compare(dto.newPassword, account.password))
      throw new BadRequestException(
        'The new password must be different from the current one',
      );

    account.password = dto.newPassword;
    await account.save();
    return { success: true, message: 'Password changed successfully' };
  }

  // Resend OTP
  async resendOtp(resendOtp: ResendOtpDto) {
    const account = await this.findAccountByEmail(
      resendOtp.email.toLowerCase(),
    );

    if (!account) {
      throw new NotFoundException('No Account record match this email address');
    }

    if (account.confirmEmailAt) {
      throw new BadRequestException(
        'This email account has already been confirmed',
      );
    }

    const { otp, hashedOtp, expiresAt } = await createOtp();

    account.confirmEmailOtp = hashedOtp;
    account.emailOtpExpiresAt = expiresAt;

    await account.save();
    const accountName =
      'companyName' in account ? account.companyName : account.fullName;
    await this._mailService.sendVerficationOtp(account.email, otp, accountName);

    return {
      message:
        'A fresh verification code has been successfully dispatched to your inbox',
      role: account.role,
    };
  }
}
