import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TripService } from './trip.service';
import { Repository } from 'typeorm';
import { Trip } from './entities/trip.entity';
import { TravelTypeService } from '../travel-type/travel-type.service';
import { getRepositoryToken } from '@nestjs/typeorm';

jest.mock('../travel-type/travel-type.service');

describe('TripService', () => {
  let service: TripService;
  let travelTypeService: TravelTypeService;
  let tripRepository: Repository<Trip>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TripService,
        TravelTypeService,
        {
          provide: getRepositoryToken(Trip),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<TripService>(TripService);
    travelTypeService = module.get<TravelTypeService>(TravelTypeService);
    tripRepository = module.get<Repository<Trip>>(getRepositoryToken(Trip));

    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a trip successfully when valid idTravelType and createTripDto are provided', async () => {
      const travelType = { name: 'Type1' };
      const createTripDto = {
        startDate: new Date('2024-04-12'),
        endDate: new Date('2024-05-12'),
        departure: 'City A',
        arrival: 'City B',
        arrivalCode: '35000',
        price: 100,
        idTravelType: 1,
        bookings: [],
      };
      const expectedTrip = {
        startDate: createTripDto.startDate,
        endDate: createTripDto.endDate,
        departure: createTripDto.departure,
        arrival: createTripDto.arrival,
        arrivalCode: createTripDto.arrivalCode,
        price: createTripDto.price,
        travelType,
      };

      travelTypeService.findOne = jest.fn().mockResolvedValue(travelType);
      tripRepository.create = jest.fn().mockReturnValue(expectedTrip);
      tripRepository.save = jest.fn().mockResolvedValue(expectedTrip);

      const result = await service.create(createTripDto);
      expect(result).toEqual(expectedTrip);
      expect(travelTypeService.findOne).toHaveBeenCalledWith(1);
      expect(tripRepository.save).toHaveBeenCalledWith(expectedTrip);
    });

    it('should throw NotFoundException when the provided idTravelType does not exist', async () => {
      travelTypeService.findOne = jest.fn().mockResolvedValue(null);

      await expect(
        service.create({
          startDate: undefined,
          endDate: undefined,
          departure: '',
          arrival: '',
          arrivalCode: '',
          price: 0,
          idTravelType: 0,
          bookings: [],
        }),
      ).rejects.toThrow(
        new NotFoundException(`TravelType with id '0' not found`),
      );
    });
  });

  describe('findAll', () => {
    it('should return an array of trips', async () => {
      const tripArray = [{}, {}];
      tripRepository.find = jest.fn().mockResolvedValue(tripArray);

      const result = await service.findAll();
      expect(result).toEqual(tripArray);
      expect(tripRepository.find).toHaveBeenCalled();
    });

    it('should return an empty array when there are no trips', async () => {
      tripRepository.find = jest.fn().mockResolvedValue([]);

      const result = await service.findAll();
      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return the trip when a valid idTrip is provided', async () => {
      const trip = { id: 1 };
      tripRepository.findOne = jest.fn().mockResolvedValue(trip);

      const result = await service.findOne(1);
      expect(result).toEqual(trip);
      expect(tripRepository.findOne).toHaveBeenCalledWith({
        where: { idTrip: 1 },
      });
    });

    it('should throw a NotFoundException if no trip is found with the given idTrip', async () => {
      tripRepository.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.findOne(1)).rejects.toThrow(
        new NotFoundException(`Trip with id '1' not found`),
      );
    });
  });

  describe('update', () => {
    it('should update the trip successfully when a valid idTrip and updateTripDto are provided', async () => {
      const existingTrip = { id: 1, departure: 'City A' };
      const updateTripDto = { departure: 'City B' };
      const updatedTrip = { ...existingTrip, ...updateTripDto };
      service.findOne = jest.fn().mockResolvedValue(existingTrip);
      tripRepository.save = jest.fn().mockResolvedValue(updatedTrip);

      const result = await service.update(1, updateTripDto);
      expect(result).toEqual(updatedTrip);
      expect(service.findOne).toHaveBeenCalledWith(1);
      expect(tripRepository.save).toHaveBeenCalledWith(updatedTrip);
    });

    it('should throw a NotFoundException if no trip exists with the given idTrip', async () => {
      service.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.update(1, {})).rejects.toThrow(
        new NotFoundException(`Trip with id '1' not found`),
      );
    });
  });
  describe('findAllByCitiesAndDate', () => {
    it('should return filtered trips based on cities and start date', async () => {
      const startDate = new Date('2024-04-23');
      const endDate = new Date('2024-04-27');
      const trips = [
        {
          idTrip: 1,
          startDate: startDate,
          endDate: endDate,
          departure: 'Toulouse',
          arrival: 'Paris',
          price: 100,
          arrivalCode: '75001',
          travelType: { idTravelType: 1, travelType: 'Business', trips: [] },
          bookings: [],
          searchs: [],
        },
      ];
      jest.spyOn(tripRepository, 'find').mockResolvedValue(trips);

      const results = await service.findAllByCitiesAndDate(
        'Paris',
        'Toulouse',
        startDate,
      );
      expect(tripRepository.find).toHaveBeenCalledWith({
        where: {
          startDate,
          arrival: 'Paris',
          departure: 'Toulouse',
        },
        relations: {
          travelType: true,
        },
        select: {
          travelType: {
            idTravelType: true,
            travelType: true,
          },
        },
      });
      expect(results).toEqual(trips);
    });

    it('should handle no trips found', async () => {
      const startDate = new Date('2024-04-23');
      jest.spyOn(tripRepository, 'find').mockResolvedValue([]);

      const results = await service.findAllByCitiesAndDate(
        'Paris',
        'Toulouse',
        startDate,
      );
      expect(results).toEqual([]);
    });
  });

  describe('remove', () => {
    it('should remove the trip successfully when a valid idTrip is provided', async () => {
      const trip = { id: 1 };
      service.findOne = jest.fn().mockResolvedValue(trip);
      tripRepository.remove = jest.fn().mockResolvedValue(trip);

      const result = await service.remove(1);
      expect(result).toBe(trip);
      expect(service.findOne).toHaveBeenCalledWith(1);
      expect(tripRepository.remove).toHaveBeenCalledWith(trip);
    });

    it('should throw a NotFoundException if no trip exists with the given idTrip', async () => {
      service.findOne = jest.fn().mockResolvedValue(null);

      await expect(service.remove(1)).rejects.toThrow(
        new NotFoundException(`Trip with id '1' not found`),
      );
    });
  });
});
