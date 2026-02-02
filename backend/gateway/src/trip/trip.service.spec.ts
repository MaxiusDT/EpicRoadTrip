import { Test, TestingModule } from '@nestjs/testing';
import { TripService } from './trip.service';
import { ClientProxy } from '@nestjs/microservices';

describe('TripService', () => {
  let service: TripService;
  let clientProxyMock: Partial<ClientProxy>;

  beforeEach(async () => {
    clientProxyMock = {
      send: jest.fn().mockImplementation(() => ({
        toPromise: jest.fn().mockResolvedValueOnce('mocked trip'),
      })),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TripService,
        { provide: 'BOOKING', useValue: clientProxyMock },
      ],
    }).compile();

    service = module.get<TripService>(TripService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should send a create message to the booking client', async () => {
      const createTripDto = {
        startDate: new Date(),
        endDate: new Date(),
        departure: 'City A',
        arrival: 'City B',
        price: 100,
        idTravelType: 1,
        arrivalCode: '35000',
      };
      service.create(createTripDto);
      expect(clientProxyMock.send).toHaveBeenCalledWith(
        'createTrip',
        createTripDto,
      );
    });
  });

  describe('findAll', () => {
    it('should send a find all trips message to the booking client', async () => {
      service.findAll();
      expect(clientProxyMock.send).toHaveBeenCalledWith('findAllTrip', {});
    });
  });

  describe('findOne', () => {
    it('should send a find one trip message to the booking client', async () => {
      const id = 1;
      service.findOne(id);
      expect(clientProxyMock.send).toHaveBeenCalledWith('findOneTrip', id);
    });
  });

  describe('update', () => {
    it('should send an update trip message to the booking client', async () => {
      const id = 1;
      const updateTripDto = { endDate: new Date() };
      service.update(id, updateTripDto);
      expect(clientProxyMock.send).toHaveBeenCalledWith('updateTrip', {
        id,
        updateTripDto,
      });
    });
  });

  describe('remove', () => {
    it('should send a remove trip message to the booking client', async () => {
      const id = 1;
      service.remove(id);
      expect(clientProxyMock.send).toHaveBeenCalledWith('removeTrip', id);
    });
  });
});
