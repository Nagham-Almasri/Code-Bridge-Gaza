import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { AiAssistantService } from './ai-assistant.service.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { AccountRole } from '../../common/enums/index.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { PaginationDto } from './dto/pagination.dto.js';
import { Types } from 'mongoose';
import { RenameConversationDto } from './dto/create-ai-assistant.dto.js';
import { ChatDto } from './dto/chat.dto.js';
@UseGuards(AuthGuard, RolesGuard)
@Roles(AccountRole.USER)
@Controller('ai-assistant')
export class AiAssistantController {
  constructor(private readonly _aiAssistantService: AiAssistantService) {}

  // Send a message and get the assistant's reply.
  @Post('chat')
  chat(@Req() req: any, @Body() dto: ChatDto) {
    return this._aiAssistantService.chat(req.account, dto);
  }

  @Post('conversations')
  createConversations(@Req() req: any) {
    return this._aiAssistantService.createConversation(req.account._id);
  }
  @Get('conversations')
  listConversations(@Req() req: any, @Query() query: PaginationDto) {
    return this._aiAssistantService.listConversations(req.account._id, query);
  }

  @Get('conversations/:id/messages')
  getMessages(
    @Req() req: any,
    @Param('id') id: Types.ObjectId,
    @Query() query: PaginationDto,
  ) {
    return this._aiAssistantService.getMessages(req.account._id, id, query);
  }

  @Patch('conversations/:id')
  renameConversation(
    @Req() req: any,
    @Param('id') id: Types.ObjectId,
    @Body() dto: RenameConversationDto,
  ) {
    return this._aiAssistantService.renameConversation(req.account._id, id, dto);
  }

  @Delete('conversations/:id')
  deleteConversation(@Req() req: any, @Param('id') id: Types.ObjectId) {
    return this._aiAssistantService.deleteConversation(req.account._id, id);
  }
}
