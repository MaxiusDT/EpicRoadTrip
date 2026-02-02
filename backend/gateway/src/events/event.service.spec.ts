import { Test, TestingModule } from '@nestjs/testing';
import { EventService } from './event.service';
import { EventsDto } from './events.dto';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, of } from 'rxjs';

describe('EventService', () => {
  let service: EventService;
  let clientProxyMock: Partial<ClientProxy>;

  beforeEach(async () => {
    clientProxyMock = {
      send: jest.fn().mockImplementation(() => ({
        toPromise: jest.fn().mockResolvedValueOnce([
          { id: 1, name: 'Event 1' },
          { id: 2, name: 'Event 2' },
        ]),
      })),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EventService,
        { provide: 'EVENT', useValue: clientProxyMock },
      ],
    }).compile();

    service = module.get<EventService>(EventService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return an array of events', async () => {
    const query: EventsDto = {
      city: '93000',
      keyword: 'music',
    };

    const mockEvents = [
      { id: 1, name: 'Event 1' },
      { id: 2, name: 'Event 2' },
    ];

    jest.spyOn(service, 'getEvents').mockReturnValue(of(mockEvents));

    const result = await firstValueFrom(service.getEvents(query));
    expect(result).toEqual(mockEvents);
  });
});
