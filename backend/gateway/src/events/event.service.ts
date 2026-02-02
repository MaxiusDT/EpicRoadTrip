import { Injectable, Inject, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { EventsDto } from './events.dto';

/**
 *  EventService class. This class is used to handle events.
 * @class EventService
 * @constructor EventService constructor
 * @param {ClientProxy} eventClient ClientProxy instance for events
 * @method getEvents Retrieves events based on the provided query
 * @method getFestivals Retrieves festivals based on the provided query
 * @method getMuseums Retrieves museums based on the provided query
 * @returns {Promise} A Promise that resolves to the result of the 'get_events' request
 */
@Injectable()
/**
 * Service for handling events.
 */
export class EventService {
  constructor(@Inject('EVENT') private readonly eventClient: ClientProxy) {}

  /**
   * Retrieves events based on the provided query.
   * @param query - The query parameters for filtering events.
   * @returns A Promise that resolves to the result of the 'get_events' request.
   */
  getEvents(@Query() query: EventsDto) {
    return this.eventClient.send('get_events', query);
  }

  /**
   * Retrieves festivals based on the provided query.
   * @param query - The query parameters for filtering festivals.
   * @returns A Promise that resolves to the result of the 'get_festivals' request.
   */
  getFestivals(@Query() query: EventsDto) {
    return this.eventClient.send('get_festivals', query);
  }

  /**
   * Retrieves museums based on the provided query.
   * @param query - The query parameters for filtering museums.
   * @returns A Promise that resolves to the result of the 'get_museums' request.
   */
  getMuseums(@Query() query: EventsDto) {
    return this.eventClient.send('get_museums', query);
  }
}
