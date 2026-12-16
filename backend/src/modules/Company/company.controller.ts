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
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AddCompanyDto } from './dto/add-company.dto.js';
import { CompanyService } from './company.service.js';
import { UpdateCompanyDto } from './dto/update-company.dto.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { AccountRole } from '../../common/enums/index.js';
import { EmailThrottlerGuard } from '../../common/guards/email-throttler.guard.js';
import { DeleteAccountDto } from './dto/delete-company.dto.js';
import { SearchCompanyDto } from './dto/search-company.dto.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { imageValidationPipe } from '../../common/pipes/image-validation.pipe.js';
import {
  CreateJobDto,
  QueryCompanyJobsDto,
  UpdateJobDto,
  UpdateJobStatusDto,
} from './dto/company-jobs.dto.js';

@Controller('company')
export class CompanyController {
  constructor(private readonly _companyService: CompanyService) {}
  @Post('add-company')
  @UseGuards(EmailThrottlerGuard)
  addCompany(@Body() addCompanyDto: AddCompanyDto) {
    return this._companyService.addCompany(addCompanyDto);
  }
  @Patch('update-company')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  updateCompany(@Body() updateCompanyDto: UpdateCompanyDto, @Req() req: any) {
    const company_id = req.account._id;
    return this._companyService.updateCompany(company_id, updateCompanyDto);
  }
  @Get('get-company')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  getCompany(@Req() req: any) {
    const company_id = req.account._id;
    return this._companyService.getCompanyById(company_id);
  }
  @Get('search-companies')
  searchCompany(@Query() searchCompanyDto: SearchCompanyDto) {
    return this._companyService.searchCompany(searchCompanyDto);
  }
  @Patch('upload-logo')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  @UseInterceptors(
    FileInterceptor('image', {
      storage: memoryStorage(),
      limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1,
      },
    }),
  )
  uploadLogo(
    @Req() req: any,
    @UploadedFile(imageValidationPipe()) file: Express.Multer.File,
  ) {
    const companyId = req.account._id;
    return this._companyService.uploadLogo(companyId, file);
  }

  @Delete('logo')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  removeLogo(@Req() req: any) {
    const companyId = req.account._id;
    return this._companyService.removeLogo(companyId);
  }

  @Delete('me')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  deleteMyAccount(@Req() req: any, @Body() dto: DeleteAccountDto) {
    return this._companyService.deleteMyAccount(req.account._id, dto);
  }

  // Numbers for the company home page.
  @Get('dashboard')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  getDashboard(@Req() req: any) {
    return this._companyService.getDashboard(req.account);
  }

  // ---- Jobs of the company (UC-14) ----

  @Post('jobs')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  createJob(@Req() req: any, @Body() dto: CreateJobDto) {
    return this._companyService.createJob(req.account, dto);
  }

  @Get('jobs')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  findMyJobs(@Req() req: any, @Query() query: QueryCompanyJobsDto) {
    return this._companyService.findMyJobs(req.account, query);
  }

  @Get('jobs/:id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  findMyJob(@Req() req: any, @Param('id') id: string) {
    return this._companyService.findMyJob(req.account, id);
  }

  @Patch('jobs/:id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  updateJob(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateJobDto) {
    return this._companyService.updateJob(req.account, id, dto);
  }

  @Patch('jobs/:id/status')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  updateJobStatus(
    @Req() req: any,
    @Param('id') id: string,
    @Body() dto: UpdateJobStatusDto,
  ) {
    return this._companyService.updateJobStatus(req.account, id, dto);
  }

  @Delete('jobs/:id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(AccountRole.COMPANY)
  removeJob(@Req() req: any, @Param('id') id: string) {
    return this._companyService.removeJob(req.account, id);
  }
}
