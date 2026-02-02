import { Test, TestingModule } from '@nestjs/testing';
import { EventService } from './event.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { FestivalService } from '../festivals/festivals.service';
import { MuseumService } from '../museums/museums.service';
import { Cache } from 'cache-manager';

describe('EventService', () => {
  let service: EventService;
  let cacheManager: Cache;
  let festivalService: FestivalService;
  let museumService: MuseumService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EventService,
        {
          provide: CACHE_MANAGER,
          useValue: {
            get: jest.fn(),
            set: jest.fn(),
          },
        },
        {
          provide: FestivalService,
          useValue: {
            getFestivalsByCity: jest.fn().mockResolvedValue({
              /* mocked festival data */
            }),
          },
        },
        {
          provide: MuseumService,
          useValue: {
            getMuseumsByCity: jest.fn().mockResolvedValue({
              /* mocked museum data */
            }),
          },
        },
      ],
    }).compile();

    service = module.get<EventService>(EventService);
    cacheManager = module.get<Cache>(CACHE_MANAGER);
    festivalService = module.get<FestivalService>(FestivalService);
    museumService = module.get<MuseumService>(MuseumService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getEvents without keyword', () => {
    it('should return cached data if available', async () => {
      const cachedEvents = { festivals: {}, museums: {} };
      jest.spyOn(cacheManager, 'get').mockResolvedValueOnce(cachedEvents);
      const result = await service.getEvents('Paris');
      expect(cacheManager.get).toHaveBeenCalledWith('events_Paris');
      expect(result).toEqual(cachedEvents);
    });

    it('should fetch from services and cache the data if not in cache', async () => {
      jest.spyOn(cacheManager, 'get').mockResolvedValueOnce(null);
      const result = await service.getEvents('Paris');
      expect(cacheManager.set).toHaveBeenCalledWith(
        'events_Paris',
        expect.anything(),
      );
      expect(festivalService.getFestivalsByCity).toHaveBeenCalledWith(
        'Paris',
        undefined,
      );
      expect(museumService.getMuseumsByCity).toHaveBeenCalledWith(
        'Paris',
        undefined,
      );
      expect(result).toHaveProperty('festivals');
      expect(result).toHaveProperty('museums');
    });
  });

  describe('getEvents with keyword', () => {
    it('should not use cache and directly fetch data', async () => {
      const result = await service.getEvents('Paris', 'art');
      expect(cacheManager.get).not.toHaveBeenCalledWith('events_Paris_art');
      expect(festivalService.getFestivalsByCity).toHaveBeenCalledWith(
        'Paris',
        'art',
      );
      expect(museumService.getMuseumsByCity).toHaveBeenCalledWith(
        'Paris',
        'art',
      );
      expect(result).toHaveProperty('festivals');
      expect(result).toHaveProperty('museums');
    });
  });
});
