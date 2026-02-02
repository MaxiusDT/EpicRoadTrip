import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { EventService } from './event.service';
import { FestivalsDataDto } from '../festivals/festivalsData.dto';
import { MuseumsDataDto } from '../museums/museumsData.dto';

type EventType = {
  museums: MuseumsDataDto; // Assurez-vous que ces types sont correctement importés
  festivals: FestivalsDataDto;
};

/**
 * Controller for handling events.
 * Delegates data fetching responsibilities to the EventService.
 */
@Controller('events')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  /**
   * Fetch events by city and keyword. Caching is managed by the EventService.
   * @param data Contains the city and optionally a keyword
   * @returns The combined festivals and museums data
   */
  @MessagePattern('get_events')
  async getEvents(data: {
    city?: string;
    keyword?: string;
  }): Promise<EventType> {
    return await this.eventService.getEvents(data.city, data.keyword);
  }

  /**
   * Fetch festival data by city and keyword.
   * @param data Contains the city and optionally a keyword
   * @returns The festivals data
   */
  @MessagePattern('get_festivals')
  getFestivals(data: { city?: string; keyword?: string }) {
    return this.eventService.getFestivals(data.city, data.keyword);
  }

  /**
   * Fetch museum data by city and keyword.
   * @param data Contains the city and optionally a keyword
   * @returns The museums data
   */
  @MessagePattern('get_museums')
  getMuseums(data: { city?: string; keyword?: string }) {
    return this.eventService.getMuseums(data.city, data.keyword);
  }
}
