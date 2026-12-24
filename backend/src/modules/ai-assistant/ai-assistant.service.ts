import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Conversation } from '../../DB/models/conversation.model.js';
import { ChatMessage } from '../../DB/models/chat-message.model.js';
import { isValidObjectId, Model, Types } from 'mongoose';
import { PaginationDto } from './dto/pagination.dto.js';
import { RenameConversationDto } from './dto/create-ai-assistant.dto.js';
import { ChatDto } from './dto/chat.dto.js';
import { AiMessage, AiProviderService } from './ai-provider.service.js';
import { ChatRole } from '../../common/enums/index.js';

// The profile fields the assistant is told about.
export interface ChatProfile {
  _id: Types.ObjectId;
  fullName?: string;
  major?: string;
  jobTitle?: string;
  experienceLevel?: string;
  skills?: string[];
  careerInterests?: string[];
}

const DEFAULT_DAILY_LIMIT = 30;
// How many earlier messages are sent with each question, so the AI remembers the conversation.
const HISTORY_SIZE = 20;
const DEFAULT_TITLE = 'New Conversation';
const TITLE_LENGTH = 60;

const SYSTEM_PROMPT = `You are the career assistant of CodeBridge Gaza, a platform that helps
students and graduates in Gaza build tech skills, find training courses and apply for jobs.
- Language: always answer in the language of the user's latest message. If they write in
  English, answer in English; if they write in Arabic, answer in Arabic. Do not switch to
  Arabic just because the platform is in Gaza or the profile mentions Gaza.
- Give practical career guidance: what to learn next, how to prepare for jobs and interviews,
  how to improve a CV, and how to choose between paths.
- Use the user's profile below to tailor the answer, but do not repeat it back to them.
- Keep answers short and clear; use short lists when they help.
- If a question has nothing to do with careers, learning or tech, politely say you can only
  help with career and learning topics.`;

function describeProfile(user: ChatProfile) {
  const lines = [
    user.fullName && `Name: ${user.fullName}`,
    user.major && `Major: ${user.major}`,
    user.jobTitle && `Target job title: ${user.jobTitle}`,
    user.experienceLevel && `Experience level: ${user.experienceLevel}`,
    user.skills?.length && `Skills: ${user.skills.join(', ')}`,
    user.careerInterests?.length && `Career interests: ${user.careerInterests.join(', ')}`,
  ].filter(Boolean);
  return lines.length ? lines.join('\n') : 'The user has not filled in their profile yet.';
}

const startOfTodayUtc = () => {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d;
};

@Injectable()
export class AiAssistantService {
  constructor(
    @InjectModel(Conversation.name)
    private readonly _conversationModel: Model<Conversation>,
    @InjectModel(ChatMessage.name)
    private readonly _messageModel: Model<ChatMessage>,
    private readonly _aiProvider: AiProviderService,
    private readonly _config: ConfigService,
  ) {}

  // Sends one message to the assistant and returns its reply. Without a
  // conversationId a new conversation is started and named after the message.
  async chat(user: ChatProfile, dto: ChatDto) {
    const dailyLimit = Number(this._config.get('AI_DAILY_LIMIT')) || DEFAULT_DAILY_LIMIT;
    const sentToday = await this._messageModel.countDocuments({
      user: user._id,
      role: ChatRole.USER,
      createdAt: { $gte: startOfTodayUtc() },
    });
    if (sentToday >= dailyLimit) {
      throw new HttpException(
        `You reached today's limit of ${dailyLimit} messages. Please try again tomorrow.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const conversation = dto.conversationId
      ? await this.findOwned(user._id, new Types.ObjectId(dto.conversationId))
      : null;

    const history: AiMessage[] = conversation
      ? (
          await this._messageModel
            .find({ conversation: conversation._id })
            .sort({ createdAt: -1, _id: -1 })
            .limit(HISTORY_SIZE)
            .lean()
        )
          .reverse()
          .map((m) => ({ role: m.role, content: m.content }))
      : [];

    const system = `${SYSTEM_PROMPT}\n\nUser profile:\n${describeProfile(user)}`;
    // Ask the AI first: if it fails, nothing is saved and the user can simply retry.
    const reply = await this._aiProvider.generate(system, [
      ...history,
      { role: ChatRole.USER, content: dto.message },
    ]);

    const now = new Date();
    const target =
      conversation ??
      (await this._conversationModel.create({
        user: user._id,
        title: dto.message.slice(0, TITLE_LENGTH),
        lastMessageAt: now,
      }));
    if (target.title === DEFAULT_TITLE) target.title = dto.message.slice(0, TITLE_LENGTH);
    target.lastMessageAt = now;

    const [, assistantMessage] = await this._messageModel.insertMany([
      { conversation: target._id, user: user._id, role: ChatRole.USER, content: dto.message },
      { conversation: target._id, user: user._id, role: ChatRole.ASSISTANT, content: reply },
    ]);
    await target.save();

    return {
      conversation: { id: target._id, title: target.title },
      reply: {
        id: assistantMessage._id,
        role: assistantMessage.role,
        content: assistantMessage.content,
        createdAt: (assistantMessage as unknown as { createdAt: Date }).createdAt,
      },
      remainingToday: Math.max(dailyLimit - sentToday - 1, 0),
    };
  }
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
        createdAt: (m as unknown as { createdAt?: Date }).createdAt,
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
