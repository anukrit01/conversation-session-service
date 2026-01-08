import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  ConversationSession,
  ConversationSessionDocument,
} from "../schemas/conversation-session.schema";

export class SessionRepository {
  constructor(
    @InjectModel(ConversationSession.name)
    private readonly model: Model<ConversationSessionDocument>,
  ) {}

  upsertSession(data: Partial<ConversationSession>) {
    return this.model.findOneAndUpdate(
      { sessionId: data.sessionId },
      { $setOnInsert: data },
      { new: true, upsert: true }
    );
  }

  findBySessionId(sessionId: string) {
    return this.model.findOne({ sessionId });
  }

  completeSession(sessionId: string) {
    return this.model.findOneAndUpdate(
      { sessionId },
      {
        $set: {
          status: "completed",
          endedAt: new Date(),
        },
      },
      { new: true }
    );
  }
}
