import { Body, Controller, Delete, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { CompanyService } from './company.service.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { AccountRole } from '../../common/enums/index.js';
import {
  AdminQueryCompaniesDto,
  UpdateCompanyStatusDto,
  VerifyCompanyDto,
} from './dto/admin-companies.dto.js';

// Companies management for the admin. Same pattern as AdminUsersController:
// the routes live in the feature's own module, under /admin.
@UseGuards(AuthGuard, RolesGuard)
@Roles(AccountRole.ADMIN)
@Controller('admin/companies')
export class AdminCompaniesController {
  constructor(private readonly _companyService: CompanyService) {}

  @Get()
  findAll(@Query() query: AdminQueryCompaniesDto) {
    return this._companyService.adminFindAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this._companyService.adminFindOne(id);
  }

  // Pause (suspend) or activate the account.
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateCompanyStatusDto) {
    return this._companyService.adminUpdateStatus(id, dto);
  }

  // Verified companies are the ones listed in the public company search.
  @Patch(':id/verify')
  verify(@Param('id') id: string, @Body() dto: VerifyCompanyDto) {
    return this._companyService.adminVerify(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this._companyService.adminRemove(id);
  }
}
