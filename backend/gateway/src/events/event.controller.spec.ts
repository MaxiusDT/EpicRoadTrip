import { Test, TestingModule } from '@nestjs/testing';
import { EventController } from './event.controller';
import { EventService } from './event.service';
import { EventsDto } from './events.dto';

describe('EventController', () => {
  let controller: EventController;
  let service: EventService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventController],
      providers: [EventService, { provide: 'EVENT', useValue: {} }],
    }).compile();

    controller = module.get<EventController>(EventController);
    service = module.get<EventService>(EventService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getEvents', () => {
    it('should return an array of events', async () => {
      const events = [
        { id: 1, name: 'Event 1' },
        { id: 2, name: 'Event 2' },
      ];
      const query: EventsDto = { city: 'Paris', keyword: 'music' };
      jest.spyOn(service, 'getEvents').mockResolvedValue(events as never);
      const result = await controller.getEvents(query);

      expect(result).toEqual(events);
    });
  });

  describe('getFestivals', () => {
    it('should return an array of festivals', async () => {
      const festivals = [
        { id: 1, name: 'Festival 1' },
        { id: 2, name: 'Festival 2' },
      ];
      const query: EventsDto = { city: 'Paris', keyword: 'music' };
      jest.spyOn(service, 'getFestivals').mockResolvedValue(festivals as never);
      const result = await controller.getFestivals(query);

      expect(result).toEqual(festivals);
    });
  });

  describe('getMuseums', () => {
    it('should return an array of museums', async () => {
      const museums = [
        { id: 1, name: 'Museum 1' },
        { id: 2, name: 'Museum 2' },
      ];
      const query: EventsDto = { city: 'Paris', keyword: 'art' };
      jest.spyOn(service, 'getMuseums').mockResolvedValue(museums as never);
      const result = await controller.getMuseums(query);

      expect(result).toEqual(museums);
    });
  });
});
