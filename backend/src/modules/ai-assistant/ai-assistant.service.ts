import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Conversation } from '../../DB/models/conversation.model.js';
import { ChatMessage } from '../../DB/models/chat-message.model.js';
import { isValidObjectId, Model, Types } from 'mongoose';
import { PaginationDto } from './dto/pagination.dto.js';
import { RenameConversationDto } from './dto/create-ai-assistant.dto.js';

@Injectable()
export class AiAssistantService {
  constructor(
    @InjectModel(Conversation.name)
    private readonly _conversationModel: Model<Conversation>,
    @InjectModel(ChatMessage.name)
    private readonly _messageModel: Model<ChatMessage>,
  ) {}
  private async findOwned(userId: Types.ObjectId, id: Types.ObjectId) {
    if (!isValidObjectId(id))
      throw new BadRequestException('Invalid conversation id');
    const conversation = await this._conversationModel.findOne({
      _id: id,
      user: userId,
    });
    if (!conversation) throw new NotFoundException('Conversation not found');
    return conversation;
  }
  async createConversation(userId: Types.ObjectId) {
    const conversation = await this._conversationModel.create({ user: userId });
    return { id: conversation._id, title: conversation.title };
  }
  async listConversations(
    userId: Types.ObjectId,
    { page = 1, limit = 20 }: PaginationDto,
  ) {
    const filter = { user: userId };
    const [items, total] = await Promise.all([
      this._conversationModel
        .find(filter)
        .sort({ lastMessageAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      this._conversationModel.countDocuments(filter),
    ]);
    return {
      items: items.map((c) => ({
        id: c._id,
        title: c.title,
        lastMessageAt: c.lastMessageAt,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getMessages(
    userId: Types.ObjectId,
    id: Types.ObjectId,
    { page = 1, limit = 50 }: PaginationDto,
  ) {
    const conversation = await this.findOwned(userId, id);
    const filter = { conversation: conversation._id };
    const [items, total] = await Promise.all([
      this._messageModel
        .find(filter)
        .sort({ createdAt: 1, _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      this._messageModel.countDocuments(filter),
    ]);
    return {
      items: items.map((m) => ({
        id: m._id,
        role: m.role,
        content: m.content,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async renameConversation(
    userId: Types.ObjectId,
    id: Types.ObjectId,
    dto: RenameConversationDto,
  ) {
    const conversation = await this.findOwned(userId, id);
    conversation.title = dto.title;
    await conversation.save();
    return {
      message: 'Conversation renamed',
      id: conversation._id,
      title: conversation.title,
    };
  }

  async deleteConversation(userId: Types.ObjectId, id: Types.ObjectId) {
    const conversation = await this.findOwned(userId, id);
    await this._messageModel.deleteMany({ conversation: conversation._id });
    await conversation.deleteOne();
    return { message: 'Conversation deleted successfully' };
  }
}
