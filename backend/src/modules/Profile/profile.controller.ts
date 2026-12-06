import {
  Patch,
  Req,
  UploadedFile,
  UseInterceptors,
  Get,
  Body,
  Controller,
  UseGuards,
  Post,
  Param,
  Delete,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProfileService } from './profile.service.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { AccountRole } from '../../common/enums/index.js';
import { SkillDto, UpdateProfileDto } from './dto/update-profile.dto.js';
import { imageValidationPipe } from '../../common/pipes/image-validation.pipe.js';

@UseGuards(AuthGuard, RolesGuard)
@Roles(AccountRole.USER, AccountRole.ADMIN)
@Controller('profile')
export class ProfileController {
  constructor(private readonly _profileService: ProfileService) {}

  // Get My Profile
  @Get('me')
  getMyProfile(@Req() req: any) {
    return this._profileService.getMyProfile(req.account);
  }

  // Update My Profile
  @Patch('me')
  updateMyProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
    return this._profileService.updateMyProfile(
      req.account._id.toString(),
      dto,
    );
  }

  // Skills (UC-04)
  @Get('me/skills')
  getSkills(@Req() req: any) {
    return this._profileService.getSkills(req.account._id.toString());
  }

  @Post('me/skills')
  addSkill(@Req() req: any, @Body() dto: SkillDto) {
    return this._profileService.addSkill(req.account._id.toString(), dto.skill);
  }

  @Patch('me/skills/:skill')
  renameSkill(
    @Req() req: any,
    @Param('skill') skill: string,
    @Body() dto: SkillDto,
  ) {
    return this._profileService.renameSkill(
      req.account._id.toString(),
      skill,
      dto.skill,
    );
  }

  @Delete('me/skills/:skill')
  removeSkill(@Req() req: any, @Param('skill') skill: string) {
    return this._profileService.removeSkill(req.account._id.toString(), skill);
  }

  // Upload Profile Photo
  @Post('me/photo')
  @UseInterceptors(FileInterceptor('photo'))
  uploadPhoto(
    @Req() req: any,
    @UploadedFile(imageValidationPipe()) file: Express.Multer.File,
  ) {
    return this._profileService.updateProfileImage(
      req.account._id.toString(),
      file,
    );
  }
}