import { Test, TestingModule } from '@nestjs/testing';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { SearchService } from './search.service';
import { Search } from './entities/search.entity';
describe('SearchService', () => {
  let service: SearchService;
  let searchRepository: Repository<Search>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SearchService,
        // TravelTypeService,
        {
          provide: getRepositoryToken(Search),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<SearchService>(SearchService);
    searchRepository = module.get<Repository<Search>>(
      getRepositoryToken(Search),
    );

    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a search successfully', async () => {
      const search = {
        userId: 1,
        trip: 1,
        dateDebut: '2024-04-12',
        depart: 'Paris',
        arrive: 'Toulouse',
        x: '100',
        y: '100',
        arriveCode: '35000',
      };
      const expectedSearch = {
        userId: search.userId,
        trip: search.trip,
        dateDebut: search.dateDebut,
        depart: search.depart,
        arrive: search.arrive,
        x: search.x,
        y: search.y,
        arriveCode: search.arriveCode,
      };

      searchRepository.create = jest.fn().mockReturnValue(expectedSearch);
      searchRepository.save = jest.fn().mockResolvedValue(expectedSearch);

      const result = await service.create(search);
      expect(result).toEqual(expectedSearch);
      expect(searchRepository.save).toHaveBeenCalledWith(expectedSearch);
    });
  });

  describe('findAll', () => {
    it('should return an array of searches', async () => {
      const searchArray = [{}, {}];
      searchRepository.find = jest.fn().mockResolvedValue(searchArray);

      const result = await service.findAll();
      expect(result).toEqual(searchArray);
      expect(searchRepository.find).toHaveBeenCalled();
    });
  });

  describe('findAllByUserId', () => {
    it('should return an array of trips', async () => {
      const tripArray = [{}, {}];
      searchRepository.find = jest.fn().mockResolvedValue(tripArray);

      const result = await service.findAll();
      expect(result).toEqual(tripArray);
      expect(searchRepository.find).toHaveBeenCalled();
    });
  });
  describe('remove', () => {
    it('should remove the trip successfully when a valid idTrip is provided', async () => {
      jest
        .spyOn(searchRepository, 'delete')
        .mockResolvedValue({ raw: [], affected: 1 });
      await service.remove(1);
      expect(searchRepository.delete).toHaveBeenCalledWith(1);
    });
  });
});
