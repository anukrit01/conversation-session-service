import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  ConversationEvent,
  ConversationEventDocument,
} from "../schemas/conversation-event.schema";

export class EventRepository {
  constructor(
    @InjectModel(ConversationEvent.name)
    private readonly model: Model<ConversationEventDocument>,
  ) {}

  async addEvent(event: ConversationEvent) {
    try {
      return await this.model.create(event);
    } catch (error) {
      if (error.code === 11000) {
        return null; // duplicate event
      }
      throw error;
    }
  }

  getEvents(sessionId: string, limit: number, offset: number) {
    return this.model
      .find({ sessionId })
      .sort({ timestamp: 1 })
      .skip(offset)
      .limit(limit);
  }
}
