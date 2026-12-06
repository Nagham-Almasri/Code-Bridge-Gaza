import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { createObserveModule } from '@nestjs/observe';
import { resolve } from 'node:path';
import type { Connection } from 'mongoose';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './modules/Auth/auth.module.js';
import { CompanyModule } from './modules/Company/company.module.js';
import { ApplicationModule } from './modules/Application/application.module.js';
import { MailModule } from './modules/mail/mail.module.js';
import { ProfileModule } from './modules/Profile/profile.module.js';
import { JobsModule } from './modules/Jobs/jobs.module.js';
import { CoursesModule } from './modules/courses/courses.module.js';
import { CvModule } from './modules/cv/cv.module.js';
import { CompanyJobsModule } from './modules/company-jobs/company-jobs.module.js';
import { DashboardModule } from './modules/dashboard/dashboard.module.js';
import { AiAssistantModule } from './modules/ai-assistant/ai-assistant.module.js';
export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: resolve('./.env'),
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('DB_URI'),
        onConnectionCreate: (connection: Connection) => {
          connection.on('connected', () => {
            console.log('Connected to MongoDB');
          });
        },
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    CompanyModule,
    ApplicationModule,
    JobsModule,
    MailModule,
    ProfileModule,
    CoursesModule,
    CvModule,
    CompanyJobsModule,
    DashboardModule,
    AiAssistantModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
