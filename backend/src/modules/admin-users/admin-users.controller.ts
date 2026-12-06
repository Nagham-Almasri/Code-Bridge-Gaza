import { Body, Controller, Delete, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { AccountRole } from '../../common/enums/index.js';
import { AdminUsersService } from './admin-users.service.js';
import { AdminQueryUsersDto, UpdateUserStatusDto } from './dto/admin-users.dto.js';

// Users Management (UC-11).
@UseGuards(AuthGuard, RolesGuard)
@Roles(AccountRole.ADMIN)
@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly _adminUsersService: AdminUsersService) {}

  @Get()
  findAll(@Query() query: AdminQueryUsersDto) {
    return this._adminUsersService.findAll(query);
  }

  // Declared before ':id' so "majors" is not read as a user id.
  @Get('majors')
  findMajors() {
    return this._adminUsersService.findMajors();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this._adminUsersService.findOne(id);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateUserStatusDto) {
    return this._adminUsersService.updateStatus(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this._adminUsersService.remove(id);
  }
}
