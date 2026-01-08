import { Injectable, NotFoundException } from "@nestjs/common";
import { SessionRepository } from "./repositories/session.repository";
import { EventRepository } from "./repositories/event.repository";
import { CreateSessionDto } from "./dto/create-session.dto";
import { CreateEventDto } from "./dto/create-event.dto";

@Injectable()
export class SessionsService {
  constructor(
    private readonly sessionRepo: SessionRepository,
    private readonly eventRepo: EventRepository,
  ) {}

  createOrGetSession(dto: CreateSessionDto) {
    return this.sessionRepo.upsertSession({
      sessionId: dto.sessionId,
      language: dto.language,
      status: "initiated",
      startedAt: new Date(),
      metadata: dto.metadata,
    });
  }

  async addEvent(sessionId: string, dto: CreateEventDto) {
    const session = await this.sessionRepo.findBySessionId(sessionId);
    if (!session) throw new NotFoundException("Session not found");

    return this.eventRepo.addEvent({
      sessionId,
      eventId: dto.eventId,
      type: dto.type,
      payload: dto.payload,
      timestamp: dto.timestamp,
    });
  }

  async getSession(sessionId: string, limit = 10, offset = 0) {
    const session = await this.sessionRepo.findBySessionId(sessionId);
    if (!session) throw new NotFoundException("Session not found");

    const events = await this.eventRepo.getEvents(
      sessionId,
      limit,
      offset,
    );

    return { session, events };
  }

  async completeSession(sessionId: string) {
    const session = await this.sessionRepo.findBySessionId(sessionId);
    if (!session) throw new NotFoundException("Session not found");

    if (session.status === "completed") return session;

    return this.sessionRepo.completeSession(sessionId);
  }
}
