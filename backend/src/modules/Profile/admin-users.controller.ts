import { Body, Controller, Delete, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { AccountRole } from '../../common/enums/index.js';
import { ProfileService } from './profile.service.js';
import { AdminQueryUsersDto, UpdateUserStatusDto } from './dto/admin-users.dto.js';

// Users Management (UC-11). Same pattern as AdminCoursesController / AdminJobsController:
// the routes are /admin/users, so they need their own controller; the logic is in ProfileService.
@UseGuards(AuthGuard, RolesGuard)
@Roles(AccountRole.ADMIN)
@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly _profileService: ProfileService) {}

  @Get()
  findAll(@Query() query: AdminQueryUsersDto) {
    return this._profileService.findAllUsers(query);
  }

  // Declared before ':id' so "majors" is not read as a user id.
  @Get('majors')
  findMajors() {
    return this._profileService.findUserMajors();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this._profileService.findUserDetails(id);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateUserStatusDto) {
    return this._profileService.updateUserStatus(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this._profileService.removeUser(id);
  }
}
