import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ConversationSessionDocument = ConversationSession & Document;

@Schema()
export class ConversationSession {
  @Prop({ required: true })
  sessionId: string;


  @Prop({
    required: true,
    enum: ["initiated", "active", "completed", "failed"],
  })
  status: string;

  @Prop({ required: true })
  language: string;

  @Prop({ required: true })
  startedAt: Date;

  @Prop()
  endedAt?: Date;

  @Prop({ type: Object })
  metadata?: Record<string, any>;
}

export const ConversationSessionSchema =
  SchemaFactory.createForClass(ConversationSession);

ConversationSessionSchema.index(
  { sessionId: 1 },
  { unique: true }
);
