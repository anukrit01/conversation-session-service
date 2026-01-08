import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
} from "@nestjs/common";
import { SessionsService } from "./sessions.service";
import { CreateSessionDto } from "./dto/create-session.dto";
import { CreateEventDto } from "./dto/create-event.dto";

@Controller("sessions")
export class SessionsController {
  constructor(private readonly service: SessionsService) {}

  @Post()
  createSession(@Body() dto: CreateSessionDto) {
    return this.service.createOrGetSession(dto);
  }

  @Post(":sessionId/events")
  addEvent(
    @Param("sessionId") sessionId: string,
    @Body() dto: CreateEventDto,
  ) {
    return this.service.addEvent(sessionId, dto);
  }

  @Get(":sessionId")
  getSession(
    @Param("sessionId") sessionId: string,
    @Query("limit") limit?: number,
    @Query("offset") offset?: number,
  ) {
    return this.service.getSession(
      sessionId,
      Number(limit) || 10,
      Number(offset) || 0,
    );
  }

  @Post(":sessionId/complete")
  complete(@Param("sessionId") sessionId: string) {
    return this.service.completeSession(sessionId);
  }
}
