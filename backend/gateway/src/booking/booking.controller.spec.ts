import { Test, TestingModule } from '@nestjs/testing';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { NotFoundException } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

describe('BookingController', () => {
  let controller: BookingController;
  let service: BookingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingController],
      providers: [
        {
          provide: BookingService,
          useValue: {
            createBooking: jest.fn(),
            findAllBookingsByUserId: jest.fn(),
            removeBooking: jest.fn(),
            getAllBookings: jest.fn(),
            getOneBooking: jest.fn(),
            updateBooking: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<BookingController>(BookingController);
    service = module.get<BookingService>(BookingService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createBooking', () => {
    it('should successfully create a booking', async () => {
      const dto = new CreateBookingDto();
      jest.spyOn(service, 'createBooking').mockResolvedValue(dto);
      expect(await controller.createBooking(dto)).toBe(dto);
      expect(service.createBooking).toHaveBeenCalledWith(dto);
    });
  });

  describe('findAllBookingsByUserId', () => {
    it('should return all bookings for a user', async () => {
      const result = [{ id: 1 }];
      jest.spyOn(service, 'findAllBookingsByUserId').mockResolvedValue(result);
      expect(await controller.findAllBookingsByUserId(1)).toBe(result);
      expect(service.findAllBookingsByUserId).toHaveBeenCalledWith(1);
    });
  });

  describe('removeBooking', () => {
    it('should remove a booking', async () => {
      jest.spyOn(service, 'removeBooking').mockResolvedValue(undefined);
      expect(await controller.removeBooking(1, 1)).toBeUndefined();
      expect(service.removeBooking).toHaveBeenCalledWith(1, 1);
    });
  });

  describe('getAllBookings', () => {
    it('should return all bookings', async () => {
      const result = [{ id: 1 }];
      jest.spyOn(service, 'getAllBookings').mockResolvedValue(result);
      expect(await controller.getAllBookings()).toBe(result);
      expect(service.getAllBookings).toHaveBeenCalled();
    });
  });

  describe('getOneBooking', () => {
    it('should return a single booking', async () => {
      const result = { id: 1 };
      jest.spyOn(service, 'getOneBooking').mockResolvedValue(result);
      expect(await controller.getOneBooking(1, 1)).toBe(result);
      expect(service.getOneBooking).toHaveBeenCalledWith(1, 1);
    });

    it('should throw a NotFoundException if no booking is found', async () => {
      jest
        .spyOn(service, 'getOneBooking')
        .mockRejectedValue(new NotFoundException());
      await expect(controller.getOneBooking(1, 1)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('updateBooking', () => {
    it('should update a booking', async () => {
      const dto = new UpdateBookingDto();
      const result = { id: 1, ...dto };
      jest.spyOn(service, 'updateBooking').mockResolvedValue(result);
      expect(await controller.updateBooking(1, 1, dto)).toBe(result);
      expect(service.updateBooking).toHaveBeenCalledWith(1, 1, dto);
    });

    it('should throw a NotFoundException if the booking to update is not found', async () => {
      jest
        .spyOn(service, 'updateBooking')
        .mockRejectedValue(new NotFoundException());
      await expect(
        controller.updateBooking(1, 1, new UpdateBookingDto()),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
