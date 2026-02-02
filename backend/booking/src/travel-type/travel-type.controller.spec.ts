import { Test, TestingModule } from '@nestjs/testing';
import { TravelTypeController } from './travel-type.controller';
import { TravelTypeService } from './travel-type.service';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';
// import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';

describe('TravelTypeController', () => {
  let controller: TravelTypeController;
  let service: jest.Mocked<TravelTypeService>;

  beforeEach(async () => {
    const mockTravelTypeService = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TravelTypeController],
      providers: [
        {
          provide: TravelTypeService,
          useValue: mockTravelTypeService,
        },
      ],
    }).compile();

    controller = module.get<TravelTypeController>(TravelTypeController);
    service = module.get<TravelTypeService>(
      TravelTypeService,
    ) as jest.Mocked<TravelTypeService>;
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call create method on service with correct parameters', async () => {
      const dto = new CreateTravelTypeDto();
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
      const id = 1;
      await controller.findOne(id);
      expect(service.findOne).toHaveBeenCalledWith(id);
    });
  });

  describe('update', () => {
    it('should call update method on service with correct parameters', async () => {
      const dto = new UpdateTravelTypeDto();
      const id = 1;
      await controller.update({ id: id, updateTravelTypeDto: dto });
      expect(service.update).toHaveBeenCalledWith(id, dto);
    });
  });

  describe('remove', () => {
    it('should call remove method on service with correct parameters', async () => {
      const id = 1;
      await controller.remove(id);
      expect(service.remove).toHaveBeenCalledWith(id);
    });
  });
});
