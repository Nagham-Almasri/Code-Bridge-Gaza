import { Module } from '@nestjs/common';
import { AdminUsersController } from './admin-users.controller.js';
import { AdminUsersService } from './admin-users.service.js';
import { UserModel } from '../../DB/models/user.model.js';
import { CompanyModel } from '../../DB/models/company.model.js';
import { ApplicationModel } from '../../DB/models/application.model.js';
import { EnrollmentModel } from '../../DB/models/enrollment.model.js';
import { CVModel } from '../../DB/models/cv.model.js';
import { ConversationModel } from '../../DB/models/conversation.model.js';
import { ChatMessageModel } from '../../DB/models/chat-message.model.js';
import { CloudinaryService } from '../../common/services/cloudinary.service.js';
import { AuthModule } from '../Auth/auth.module.js';

@Module({
  imports: [
    UserModel,
    CompanyModel,
    ApplicationModel,
    EnrollmentModel,
    CVModel,
    ConversationModel,
    ChatMessageModel,
    AuthModule,
  ],
  controllers: [AdminUsersController],
  providers: [AdminUsersService, CloudinaryService],
})
export class AdminUsersModule {}
