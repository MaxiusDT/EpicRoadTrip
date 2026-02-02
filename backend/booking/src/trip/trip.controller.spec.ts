import { Test, TestingModule } from '@nestjs/testing';
import { TripController } from './trip.controller';
import { TripService } from './trip.service';
import { UpdateTripDto } from './dto/update-trip.dto';

describe('TripController', () => {
  let controller: TripController;
  let tripService: TripService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TripController],
      providers: [
        {
          provide: TripService,
          useValue: {
            create: jest.fn().mockResolvedValue('mocked trip'),
            findAll: jest.fn().mockResolvedValue(['mocked trip list']),
            findOne: jest.fn().mockResolvedValue('mocked single trip'),
            update: jest.fn().mockResolvedValue('mocked updated trip'),
            remove: jest.fn().mockResolvedValue('mocked removed trip'),
            findAllByCitiesAndDate: jest
              .fn()
              .mockImplementation((arrival, departure, startDate) =>
                Promise.resolve([
                  {
                    id: 1,
                    startDate: startDate,
                    endDate: new Date(
                      startDate.getTime() + 4 * 24 * 60 * 60 * 1000,
                    ),
                    departure: departure,
                    arrival: arrival,
                    price: 100,
                  },
                ]),
              ),
          },
        },
      ],
    }).compile();

    controller = module.get<TripController>(TripController);
    tripService = module.get<TripService>(TripService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call create method of TripService with correct parameters', async () => {
      const createTripDto = {
        startDate: new Date(),
        endDate: new Date(),
        departure: 'City A',
        arrival: 'City B',
        arrivalCode: '35000',
        price: 100,
        bookings: [],
        idTravelType: 1,
      };
      await controller.create(createTripDto);
      expect(tripService.create).toHaveBeenCalledWith(createTripDto);
    });
  });

  describe('findAll', () => {
    it('should call findAll method of TripService', async () => {
      await controller.findAll();
      expect(tripService.findAll).toHaveBeenCalled();
    });
  });

  describe('findAllByCitiesAndDate', () => {
    it('should return an array of trips filtered by cities and date', async () => {
      const mockTrips = [
        {
          id: 1,
          startDate: new Date('2024-04-23'),
          endDate: new Date('2024-04-27'),
          departure: 'Toulouse',
          arrival: 'Paris',
          price: 100,
        },
      ];
      const query = {
        arrival: 'Paris',
        departure: 'Toulouse',
        startDate: new Date('2024-04-23'),
      };

      const result = await controller.findAllByCitiesAndDate(query);
      expect(tripService.findAllByCitiesAndDate).toHaveBeenCalledWith(
        'Paris',
        'Toulouse',
        new Date('2024-04-23'),
      );
      expect(result).toEqual(mockTrips);
    });
  });

  describe('findOne', () => {
    it('should call findOne method of TripService with correct parameter', async () => {
      const idTrip = 1;
      await controller.findOne(idTrip);
      expect(tripService.findOne).toHaveBeenCalledWith(idTrip);
    });
  });

  describe('update', () => {
    it('should call update method of TripService with correct parameters', async () => {
      const updateTripDto: UpdateTripDto = {
        startDate: new Date(),
        endDate: new Date(),
        departure: 'Toulouse',
        arrival: 'Paris',
        price: 20,
      };
      const idTrip = 1;
      await controller.update({ idTrip, updateTripDto });
      expect(tripService.update).toHaveBeenCalledWith(idTrip, updateTripDto);
    });
  });

  describe('remove', () => {
    it('should call remove method of TripService with correct parameter', async () => {
      const idTrip = 1;
      await controller.remove(idTrip);
      expect(tripService.remove).toHaveBeenCalledWith(idTrip);
    });
  });
});
