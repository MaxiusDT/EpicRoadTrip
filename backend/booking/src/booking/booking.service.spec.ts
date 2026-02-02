import { Test, TestingModule } from '@nestjs/testing';
import { BookingService } from './booking.service';
import { Booking } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { TripService } from '../trip/trip.service';
import { Trip } from '../trip/entities/trip.entity';
import { TravelTypeService } from '../travel-type/travel-type.service';
import { TravelType } from '../travel-type/entities/travel-type.entity';
import { CreateTripDto } from '../trip/dto/create-trip.dto';

const booking1 = {
  idUser: 1,
  nbPeople: 3,
  idTrip: 2,
};

const bookingArray: CreateBookingDto[] = [
  booking1,
  {
    idUser: 2,
    nbPeople: 1,
    idTrip: 15,
  },
  {
    idUser: 4,
    nbPeople: 5,
    idTrip: 8,
  },
];

const oneBooking: CreateBookingDto = {
  idUser: 3,
  nbPeople: 6,
  idTrip: 12,
};

const oneTrip: CreateTripDto = {
  startDate: new Date('2024-04-27'),
  endDate: new Date('2024-04-27'),
  departure: 'Toulouse',
  arrival: 'Paris',
  arrivalCode: '35000',
  price: 20,
  idTravelType: 1,
  bookings: [],
};

const updatedBooking: UpdateBookingDto = {
  nbPeople: 10,
};

describe('BookingService', () => {
  let bookingService: BookingService;
  let repo: Repository<Booking>;
  let tripService: TripService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingService,
        TripService,
        TravelTypeService,
        {
          provide: getRepositoryToken(Trip),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(TravelType),
          useClass: Repository,
        },
        {
          provide: TripService,
          useValue: {
            findOne: jest.fn().mockResolvedValue(oneTrip),
          },
        },
        {
          provide: getRepositoryToken(Booking),
          useValue: {
            find: jest.fn().mockResolvedValue(bookingArray),
            findOne: jest.fn().mockResolvedValue(oneBooking),
            create: jest.fn().mockReturnValue(oneBooking),
            save: jest.fn(),
            update: jest.fn().mockResolvedValue(true),
            remove: jest.fn().mockResolvedValue(true),
          },
        },
      ],
    }).compile();

    bookingService = module.get<BookingService>(BookingService);
    repo = module.get<Repository<Booking>>(getRepositoryToken(Booking));
    tripService = module.get<TripService>(TripService);
  });

  describe('findAllBooking', () => {
    it('should return all bookings', async () => {
      const bookings = await bookingService.findAll();
      expect(bookings).toEqual(bookingArray);
    });
  });

  describe('findOneBooking', () => {
    it('should find one booking', () => {
      const spy = jest.spyOn(bookingService, 'findOne');
      expect(bookingService.findOne(12, 3)).resolves.toEqual(oneBooking);
      expect(spy).toHaveBeenCalledWith(12, 3);
    });
    it('should throw a not found exception if booking does not exist (findOne, trip)', async () => {
      jest.spyOn(tripService, 'findOne').mockResolvedValueOnce(null);
      await expect(bookingService.findOne(111, 111)).rejects.toThrow(
        NotFoundException,
      );
    });
    it('should throw a not found exception if booking does not exist (findOne, user)', async () => {
      jest.spyOn(repo, 'findOne').mockResolvedValueOnce(null);
      await expect(bookingService.findOne(111, 111)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('createBooking', () => {
    it('should create a booking', async () => {
      await expect(bookingService.create(oneBooking)).resolves.toEqual(
        oneBooking,
      );
    });
    it('should throw a not found exception (create booking)', async () => {
      jest.spyOn(tripService, 'findOne').mockResolvedValueOnce(null);
      await expect(bookingService.create(oneBooking)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('updateBooking', () => {
    it('should update a booking', async () => {
      const booking = await bookingService.update(12, 3, updatedBooking);
      expect(booking).toEqual({ idUser: 3, nbPeople: 10, idTrip: 12 });
      expect(repo.save).toHaveBeenCalledTimes(1);
      expect(repo.save).toHaveBeenCalledWith({
        idTrip: 12,
        idUser: 3,
        nbPeople: 10,
      });
    });
    it('should throw a not found exception if booking does not exist (updateBooking)', async () => {
      jest.spyOn(bookingService, 'findOne').mockResolvedValueOnce(null);
      await expect(
        bookingService.update(111, 111, updatedBooking),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('removeBooking', () => {
    it('should remove a booking', async () => {
      await expect(bookingService.remove(12, 3)).resolves.toEqual({
        deleted: true,
      });
    });
    it('should throw a not found exception if booking does not exist (removeBooking)', async () => {
      jest.spyOn(bookingService, 'findOne').mockResolvedValueOnce(null);
      await expect(bookingService.remove(111, 111)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
