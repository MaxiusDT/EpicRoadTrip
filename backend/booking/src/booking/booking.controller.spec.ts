import { Test, TestingModule } from '@nestjs/testing';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
// import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';

describe('BookingController', () => {
  let controller: BookingController;
  let service: jest.Mocked<BookingService>;

  beforeEach(async () => {
    const mockBookingService = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingController],
      providers: [
        {
          provide: BookingService,
          useValue: mockBookingService,
        },
      ],
    }).compile();

    controller = module.get<BookingController>(BookingController);
    service = module.get<BookingService>(
      BookingService,
    ) as jest.Mocked<BookingService>;
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call create method on service with correct parameters', async () => {
      const dto = new CreateBookingDto();
      await controller.create(dto);
      expect(service.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('findAll', () => {
    it('should call findAll method on service', async () => {
      await controller.findAll();
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should call findOne method on service with correct parameters', async () => {
      const idUser = 1;
      const idTrip = 1;
      await controller.findOne(idTrip, idUser);
      expect(service.findOne).toHaveBeenCalledWith(idTrip, idUser);
    });
  });

  describe('update', () => {
    it('should call update method on service with correct parameters', async () => {
      const dto = new UpdateBookingDto();
      const idUser = 1;
      const idTrip = 1;
      await controller.update({
        idUser: idUser,
        idTrip: idTrip,
        updateBookingDto: dto,
      });
      expect(service.update).toHaveBeenCalledWith(idTrip, idUser, dto);
    });
  });

  describe('remove', () => {
    it('should call remove method on service with correct parameters', async () => {
      const idUser = 1;
      const idTrip = 1;
      await controller.remove({ idTrip, idUser });
      expect(service.remove).toHaveBeenCalledWith(idTrip, idUser);
    });
  });
});
