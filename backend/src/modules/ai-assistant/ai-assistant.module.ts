import { Module } from '@nestjs/common';
import { AiAssistantService } from './ai-assistant.service.js';
import { AiAssistantController } from './ai-assistant.controller.js';
import { AiProviderService } from './ai-provider.service.js';
import { UserModel } from '../../DB/models/user.model.js';
import { CompanyModel } from '../../DB/models/company.model.js';
import { AuthModule } from '../Auth/auth.module.js';
import { JwtModule } from '@nestjs/jwt';
import { ConversationModel } from '../../DB/models/conversation.model.js';
import { ChatMessageModel } from '../../DB/models/chat-message.model.js';

@Module({
  controllers: [AiAssistantController],
  providers: [AiAssistantService, AiProviderService],
  imports: [
    CompanyModel,
    AuthModule,
    JwtModule.register({}),
    UserModel,
    ChatMessageModel,
    ConversationModel,
  ],
})
export class AiAssistantModule {}
