import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class Conversation {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;
  @Prop({
    type: String,
    trim: true,
    maxlength: 100,
    default: 'New Conversation',
  })
  title: string;
  @Prop({ type: Date, default: Date.now })
  lastMessageAt: Date;
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);
ConversationSchema.index({ user: 1, lastMessageAt: -1 });
export const ConversationModel = MongooseModule.forFeature([
  { name: Conversation.name, schema: ConversationSchema },
]);
