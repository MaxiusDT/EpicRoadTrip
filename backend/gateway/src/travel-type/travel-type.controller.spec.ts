import { Test, TestingModule } from '@nestjs/testing';
import { TravelTypeController } from './travel-type.controller';
import { TravelTypeService } from './travel-type.service';

describe('TravelTypeController', () => {
  let controller: TravelTypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TravelTypeController],
      providers: [TravelTypeService],
    }).compile();

    controller = module.get<TravelTypeController>(TravelTypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
