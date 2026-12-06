import { Module } from '@nestjs/common';
import { CompanyController } from './company.controller.js';
import { CompanyService } from './company.service.js';
import { CompanyModel } from '../../DB/models/company.model.js';
import { MailService } from '../mail/mail.service.js';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from '../Auth/auth.module.js';
import { UserModel } from '../../DB/models/user.model.js';
import { CloudinaryService } from '../../common/services/cloudinary.service.js';
import { JobModel } from '../../DB/models/job.model.js';
import { ApplicationModel } from '../../DB/models/application.model.js';
import { CompanyJobsController } from './company-jobs.controller.js';
import { CompanyJobsService } from './company-jobs.service.js';

@Module({
  controllers: [CompanyController, CompanyJobsController],
  providers: [CompanyService, CompanyJobsService, MailService, CloudinaryService],
  imports: [
    CompanyModel,
    AuthModule,
    JwtModule.register({}),
    UserModel,
    JobModel,
    ApplicationModel,
  ],
})
export class CompanyModule {}
