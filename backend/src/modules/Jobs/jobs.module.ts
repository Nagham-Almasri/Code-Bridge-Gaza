import { Module } from '@nestjs/common';
import { JobsController } from './jobs.controller.js';
import { AdminJobsController } from './admin-jobs.controller.js';
import { JobsService } from './jobs.service.js';
import { JobModel } from '../../DB/models/job.model.js';
import { UserModel } from '../../DB/models/user.model.js';
import { CompanyModel } from '../../DB/models/company.model.js';
import { ApplicationModel } from '../../DB/models/application.model.js';
import { JobRecommendationsService } from './job-recommendations.service.js';
import { AuthModule } from '../Auth/auth.module.js';
import { MailModule } from '../mail/mail.module.js';

@Module({
  imports: [JobModel, UserModel, CompanyModel, ApplicationModel, AuthModule, MailModule],
  controllers: [JobsController, AdminJobsController],
  providers: [JobsService, JobRecommendationsService],
  exports: [JobsService],
})
export class JobsModule {}
