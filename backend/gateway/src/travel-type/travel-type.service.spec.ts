import { Test, TestingModule } from '@nestjs/testing';
import { TravelTypeService } from './travel-type.service';

describe('TravelTypeService', () => {
  let service: TravelTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TravelTypeService],
    }).compile();

    service = module.get<TravelTypeService>(TravelTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
