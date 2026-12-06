import { Module } from '@nestjs/common';
import { CompanyJobsController } from './company-jobs.controller.js';
import { CompanyJobsService } from './company-jobs.service.js';
import { JobModel } from '../../DB/models/job.model.js';
import { ApplicationModel } from '../../DB/models/application.model.js';
import { UserModel } from '../../DB/models/user.model.js';
import { CompanyModel } from '../../DB/models/company.model.js';
import { AuthModule } from '../Auth/auth.module.js';

@Module({
  imports: [JobModel, ApplicationModel, UserModel, CompanyModel, AuthModule],
  controllers: [CompanyJobsController],
  providers: [CompanyJobsService],
})
export class CompanyJobsModule {}
