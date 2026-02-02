import { Inject, Injectable } from '@nestjs/common';
import { FestivalService } from '../festivals/festivals.service';
import { MuseumService } from '../museums/museums.service';
import { FestivalsDataDto } from 'src/festivals/festivalsData.dto';
import { MuseumsDataDto } from 'src/museums/museumsData.dto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

export type EventType = {
  museums: MuseumsDataDto;
  festivals: FestivalsDataDto;
};

/**
 * Service for handling events data fetching and caching.
 * Manages data retrieval for festivals and museums based on city and keyword,
 * caching the results when no keyword is provided.
 */
@Injectable()
export class EventService {
  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private readonly festivalService: FestivalService,
    private readonly museumService: MuseumService,
  ) {}

  /**
   * Retrieves combined events data (festivals and museums) based on city and keyword.
   * Caches data only when keyword is absent.
   * @param city Optional city filter
   * @param keyword Optional keyword filter
   * @returns Combined EventType data including festivals and museums
   */
  async getEvents(city?: string, keyword?: string): Promise<EventType> {
    if (!keyword) {
      const cacheKey = `events_${city || 'all'}`;
      const cachedEvents = await this.cacheManager.get<EventType>(cacheKey);
      if (cachedEvents) {
        console.log('return cache');
        return cachedEvents;
      }
    }

    const festivalsPromise = this.getFestivals(city, keyword);
    const museumsPromise = this.getMuseums(city, keyword);
    const [festivals, museums] = await Promise.all([
      festivalsPromise,
      museumsPromise,
    ]);

    const events: EventType = { festivals, museums };

    if (!keyword) {
      const cacheKey = `events_${city || 'all'}`;
      await this.cacheManager.set(cacheKey, events); // Store for one day
    }
    return events;
  }

  /**
   * Retrieves festival data by city and keyword, caching only city-based queries.
   * @param city Optional city filter
   * @param keyword Optional keyword filter
   * @returns FestivalsDataDto object containing festival data
   */
  async getFestivals(
    city?: string,
    keyword?: string,
  ): Promise<FestivalsDataDto> {
    if (!keyword) {
      const cacheKey = `festivals_${city || 'all'}`;
      const cachedData =
        await this.cacheManager.get<FestivalsDataDto>(cacheKey);
      if (cachedData) {
        return cachedData;
      }
    }

    const data = await this.festivalService.getFestivalsByCity(city, keyword);
    if (!keyword) {
      const cacheKey = `festivals_${city || 'all'}`;
      await this.cacheManager.set(cacheKey, data);
    }
    return data;
  }

  /**
   * Retrieves museum data by city and keyword, caching only city-based queries.
   * @param city Optional city filter
   * @param keyword Optional keyword filter
   * @returns MuseumsDataDto object containing museum data
   */
  async getMuseums(city?: string, keyword?: string): Promise<MuseumsDataDto> {
    if (!keyword) {
      const cacheKey = `museums_${city || 'all'}`;
      const cachedData = await this.cacheManager.get<MuseumsDataDto>(cacheKey);
      if (cachedData) {
        return cachedData;
      }
    }

    const data = await this.museumService.getMuseumsByCity(city, keyword);
    if (!keyword) {
      const cacheKey = `museums_${city || 'all'}`;
      await this.cacheManager.set(cacheKey, data);
    }
    return data;
  }
}
