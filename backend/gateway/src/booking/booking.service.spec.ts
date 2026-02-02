import { Test, TestingModule } from '@nestjs/testing';
import { BookingService } from './booking.service';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom, of, throwError } from 'rxjs';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

describe('BookingService', () => {
  let service: BookingService;
  let clientProxy: ClientProxy;

  const mockClientProxy = {
    send: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingService,
        {
          provide: 'BOOKING',
          useValue: mockClientProxy,
        },
      ],
    }).compile();

    service = module.get<BookingService>(BookingService);
    clientProxy = module.get<ClientProxy>('BOOKING');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createBooking', () => {
    it('should create a booking', async () => {
      const dto = new CreateBookingDto();
      jest
        .spyOn(clientProxy, 'send')
        .mockImplementation(() => of({ id: 1, ...dto }));
      const result = await service.createBooking(dto);
      expect(clientProxy.send).toHaveBeenCalledWith('createBooking', dto);
      expect(result).toEqual({ id: 1, ...dto });
    });
  });

  describe('getAllBookings', () => {
    it('should return all bookings', async () => {
      jest.spyOn(clientProxy, 'send').mockImplementation(() => of([{ id: 1 }]));
      const result = await service.getAllBookings();
      expect(clientProxy.send).toHaveBeenCalledWith('findAllBooking', {});
      expect(result).toEqual([{ id: 1 }]);
    });

    it('should handle errors', async () => {
      jest
        .spyOn(clientProxy, 'send')
        .mockReturnValue(throwError(() => new Error('Network error')));
      await expect(service.getAllBookings()).rejects.toThrow('Network error');
    });
  });

  describe('getOneBooking', () => {
    it('should return a single booking', async () => {
      const idTrip = 1,
        idUser = 1;
      jest
        .spyOn(clientProxy, 'send')
        .mockImplementation(() => of({ idTrip, idUser }));
      const result = await service.getOneBooking(idTrip, idUser);
      expect(clientProxy.send).toHaveBeenCalledWith('findOneBooking', {
        idTrip,
        idUser,
      });
      expect(result).toEqual({ idTrip, idUser });
    });
    //Add test for find one booking  with idUser is not found or idTrip is not exist
    it('should throw a NotFoundException if no booking is found', async () => {
      jest
        .spyOn(clientProxy, 'send')
        .mockReturnValue(throwError(() => new Error('Booking not found')));
      await expect(service.getOneBooking(1, 1)).rejects.toThrow(
        'Booking not found',
      );
    });
  });

  describe('updateBooking', () => {
    it('should update a booking', async () => {
      const dto = new UpdateBookingDto();
      const idTrip = 1,
        idUser = 1;
      jest
        .spyOn(clientProxy, 'send')
        .mockImplementation(() => of({ idTrip, idUser, ...dto }));
      const result = await service.updateBooking(idTrip, idUser, dto);
      expect(clientProxy.send).toHaveBeenCalledWith('updateBooking', {
        idTrip,
        idUser,
        updateBookingDto: dto,
      });
      expect(result).toEqual({ idTrip, idUser, ...dto });
    });
  });

  describe('removeBooking', () => {
    it('should remove a booking', async () => {
      const idTrip = 1,
        idUser = 1;
      jest
        .spyOn(clientProxy, 'send')
        .mockImplementation(() => of({ success: true }));
      const result = await service.removeBooking(idTrip, idUser);
      expect(clientProxy.send).toHaveBeenCalledWith('removeBooking', {
        idTrip,
        idUser,
      });
      expect(result).toEqual({ success: true });
    });
  });

  describe('findAllBookingsByUserId', () => {
    it('should find all bookings for a user', async () => {
      const idUser = 1;
      jest
        .spyOn(clientProxy, 'send')
        .mockImplementation(() => of([{ idUser, tripId: 101 }]));
      const result = await lastValueFrom(
        await service.findAllBookingsByUserId(idUser),
      );
      expect(clientProxy.send).toHaveBeenCalledWith(
        'findAllBookingsByUserId',
        idUser,
      );
      expect(result).toEqual([{ idUser, tripId: 101 }]);
    });
  });
});
