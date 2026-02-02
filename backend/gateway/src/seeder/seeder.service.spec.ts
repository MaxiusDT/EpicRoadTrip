import { Test, TestingModule } from '@nestjs/testing';
import { SeederService } from './seeder.service';
import { UsersService } from '../users/users.service';

describe('SeederService', () => {
  let service: SeederService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SeederService,
        UsersService,
        { provide: 'AUTH', useValue: {} },
        { provide: 'BOOKING', useValue: {} },
        { provide: 'EVENT', useValue: {} },
      ],
    }).compile();

    service = module.get<SeederService>(SeederService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
