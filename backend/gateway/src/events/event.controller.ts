import { Controller, Get, Query } from '@nestjs/common';
import { EventService } from './event.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { EventsDto } from './events.dto';

/**
 * The controller for the events.
 * @class EventController
 * @constructor
 * @param eventService - The service for the events.
 * @method getEvents - Retrieves a list of events.
 * @method getFestivals - Retrieves a list of festivals.
 */
@Controller('events')
@ApiTags('Events')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  /**
   * Retrieves a list of events.
   * @param queryParams - The query parameters for filtering events.
   * @returns A list of events.
   */
  @Get('')
  @ApiOperation({ summary: 'Events', tags: ['Events'] })
  @ApiResponse({
    status: 200,
    description: 'A list of events.',
  })
  @ApiResponse({
    status: 400,
    description: 'BadRequest',
  })
  getEvents(@Query() queryParams: EventsDto) {
    return this.eventService.getEvents(queryParams);
  }

  /**
   * Retrieves a list of festivals.
   * @param queryParams - The query parameters for filtering festivals.
   * @returns A list of festivals.
   */
  @Get('/festivals')
  @ApiOperation({ summary: 'Retrieve all festivals', tags: ['Events'] })
  @ApiResponse({
    status: 200,
    description: 'A list of festivals.',
  })
  @ApiResponse({
    status: 400,
    description: 'BadRequest',
  })
  getFestivals(@Query() queryParams: EventsDto) {
    return this.eventService.getFestivals(queryParams);
  }

  /**
   * Retrieves a list of museums.
   * @param queryParams - The query parameters for filtering museums.
   * @returns A list of museums.
   */
  @Get('/museums')
  @ApiOperation({ summary: 'Retrieve all museums', tags: ['Events'] })
  @ApiResponse({
    status: 200,
    description: 'A list of museums.',
  })
  @ApiResponse({
    status: 400,
    description: 'BadRequest',
  })
  getMuseums(@Query() queryParams: EventsDto) {
    return this.eventService.getMuseums(queryParams);
  }
}
