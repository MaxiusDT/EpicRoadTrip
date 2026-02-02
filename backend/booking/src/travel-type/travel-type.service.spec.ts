import { Test, TestingModule } from '@nestjs/testing';
import { TravelTypeService } from './travel-type.service';
import { TravelType } from './entities/travel-type.entity';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { NotFoundException } from '@nestjs/common';


const travelTypeString = 'plane';

const travelTypeArray: CreateTravelTypeDto[] = [
  {
    travelType: travelTypeString,
  },
  {
    travelType: 'bus',
  },
  {
    travelType: 'car',
  },
];

const oneTravelType: CreateTravelTypeDto = {
  travelType: travelTypeString,
};

const updateTravelTypeDto: UpdateTravelTypeDto = {
  travelType: travelTypeString,
};

describe('TravelTypeService', () => {
  let service: TravelTypeService;
  let repo: Repository<TravelType>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TravelTypeService,
        {
          provide: getRepositoryToken(TravelType),
          useValue: {
            find: jest.fn().mockResolvedValue(travelTypeArray),
            findOne: jest.fn().mockResolvedValue(oneTravelType),
            create: jest.fn().mockReturnValue(oneTravelType),
            save: jest.fn(),
            update: jest.fn().mockResolvedValue(true),
            delete: jest.fn().mockResolvedValue(true),
          },
        },
      ],
    }).compile();

    service = module.get<TravelTypeService>(TravelTypeService);
    repo = module.get<Repository<TravelType>>(getRepositoryToken(TravelType));
  });

  describe('findAllTravelType', () => {
    it('should return all travel types', async () => {
      const travelTypes = await service.findAll();
      expect(travelTypes).toEqual(travelTypeArray);
    });
  });

  describe('findOneTravelType', () => {
    it('should find one travel type', () => {
      const spy = jest.spyOn(repo, 'findOne');
      expect(service.findOne(15)).resolves.toEqual(oneTravelType);
      expect(spy).toHaveBeenCalledWith({ where: { idTravelType: 15 } });
    });
    it('should throw a not found exception if travel type does not exist (findOne)', async () => {
      jest.spyOn(service['travelTypeRepository'], 'findOne').mockResolvedValue(undefined);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('createTravelType', () => {
    it('should create a travel type', () => {
      expect(
        service.create({
          travelType: travelTypeString,
        }),
      );
      expect(repo.create).toHaveBeenCalledTimes(1);
      expect(repo.create).toHaveBeenCalledWith({
        travelType: travelTypeString,
      });
      expect(repo.save).toHaveBeenCalledTimes(1);
    });
  });

  describe('updateTravelType', () => {
    it('should update a travel type', async () => {
      const travelType = await service.update(15, updateTravelTypeDto);
      expect(travelType).toEqual(oneTravelType);
      expect(repo.update).toHaveBeenCalledTimes(1);
      expect(repo.update).toHaveBeenCalledWith(15, {
        travelType: travelTypeString,
      });
    });
    it('should throw a not found exception if travel type does not exist (updateTravelType)', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValueOnce(null);
      await expect(service.update(1,{travelType: "plane"})).rejects.toThrow(NotFoundException);
    });
  });

  describe('removeTravelType', () => {
    it('should remove a travel type', async () => {
      await expect(service.remove(15)).resolves.toEqual({ deleted: true });
    });
    it('should throw a not found exception if travel type does not exist (removeTravelType)', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValueOnce(null);
      await expect(service.remove(15)).rejects.toThrow(NotFoundException);
    });
  });
});
