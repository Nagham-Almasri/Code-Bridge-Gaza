import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
import { ChatRole } from '../../common/enums/index.js';
export type ChatMessageDocument = HydratedDocument<ChatMessage>;

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class ChatMessage {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Conversation', required: true })
  conversation: Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ type: String, enum: ChatRole, required: true })
  role: ChatRole;

  @Prop({ type: String, required: true, maxlength: 8000 })
  content: string;
}
export const ChatMessageSchema = SchemaFactory.createForClass(ChatMessage);
ChatMessageSchema.index({ conversation: 1, createdAt: 1 });

export const ChatMessageModel = MongooseModule.forFeature([
  { name: ChatMessage.name, schema: ChatMessageSchema },
]);
