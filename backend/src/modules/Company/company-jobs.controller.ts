import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { AccountRole } from '../../common/enums/index.js';
import { CompanyJobsService } from './company-jobs.service.js';
import {
  CreateJobDto,
  QueryCompanyJobsDto,
  UpdateJobDto,
  UpdateJobStatusDto,
} from './dto/company-jobs.dto.js';

// Company dashboard: post and manage the company's own jobs (UC-14).
@UseGuards(AuthGuard, RolesGuard)
@Roles(AccountRole.COMPANY)
@Controller('company/jobs')
export class CompanyJobsController {
  constructor(private readonly _companyJobsService: CompanyJobsService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateJobDto) {
    return this._companyJobsService.create(req.account, dto);
  }

  @Get()
  findAll(@Req() req: any, @Query() query: QueryCompanyJobsDto) {
    return this._companyJobsService.findAll(req.account, query);
  }

  @Get(':id')
  findOne(@Req() req: any, @Param('id') id: string) {
    return this._companyJobsService.findOne(req.account, id);
  }

  @Patch(':id')
  update(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateJobDto) {
    return this._companyJobsService.update(req.account, id, dto);
  }

  @Patch(':id/status')
  updateStatus(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateJobStatusDto) {
    return this._companyJobsService.updateStatus(req.account, id, dto);
  }

  @Delete(':id')
  remove(@Req() req: any, @Param('id') id: string) {
    return this._companyJobsService.remove(req.account, id);
  }
}
