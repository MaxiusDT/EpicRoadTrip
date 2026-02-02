import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository } from 'typeorm';
import { TravelType } from './entities/travel-type.entity';
/**
 * Delete result type.
 * @typedef DeleteResultType
 */
type DeleteResultType = {
  deleted: DeleteResult | boolean;
  message?: string;
};

/**
 * Service for handling travel types.
 * @class TravelTypeService
 * @constructor TravelTypeService constructor
 * @param {Repository<TravelType>} travelTypeRepository Repository instance for TravelType
 * @method create Create a travel type
 * @method findAll Find all travel types
 * @method findOne Find a travel type
 * @method update Update a travel type
 * @method remove Remove a travel type
 */
@Injectable()
export class TravelTypeService {
  constructor(
    @InjectRepository(TravelType)
    private travelTypeRepository: Repository<TravelType>,
  ) {}

  /**
   * Create a travel type.
   * @param createTravelTypeDto - The travel type details.
   * @returns A Promise that resolves to the result of the 'create' request.
   */
  async create(createTravelTypeDto: CreateTravelTypeDto): Promise<TravelType> {
    const { travelType } = createTravelTypeDto;
    const newTravelType = this.travelTypeRepository.create({
      travelType: travelType,
    });
    return this.travelTypeRepository.save(newTravelType);
  }
  /**
   * Find all travel types.
   * @returns A Promise that resolves to the result of the 'find' request.
   */
  async findAll(): Promise<TravelType[]> {
    return await this.travelTypeRepository.find();
  }

  /**
   * Find a travel type.
   * @param idTravelType - The id of the travel type to find.
   * @returns A Promise that resolves to the result of the 'findOne' request.
   */
  async findOne(idTravelType: number): Promise<TravelType | null> {
    const travelType = await this.travelTypeRepository.findOne({
      where: { idTravelType },
    });

    if (!travelType) {
      throw new NotFoundException(
        `Travel type with id '${idTravelType}' not found`,
      );
    }

    return travelType;
  }
  /**
   * Update a travel type.
   * @param idTravelType - The id of the travel type to update.
   * @param updateTravelTypeDto - The travel type details to update.
   * @returns A Promise that resolves to the result of the 'update' request.
   * @throws NotFoundException
   * @returns {Promise<TravelType>}
   */
  async update(
    idTravelType: number,
    updateTravelTypeDto: UpdateTravelTypeDto,
  ): Promise<TravelType> {
    const travelType = await this.findOne(idTravelType);

    if (!travelType) {
      throw new NotFoundException(
        `Travel type with id '${travelType}' not found`,
      );
    }

    Object.keys(updateTravelTypeDto).forEach((key) => {
      if (updateTravelTypeDto[key] !== undefined) {
        travelType[key] = updateTravelTypeDto[key];
      }
    });
    await this.travelTypeRepository.update(idTravelType, travelType);
    return travelType;
  }

  /**
   * Remove a travel type.
   * @param idTravelType - The id of the travel type to remove.
   * @returns A Promise that resolves to the result of the 'delete' request.
   * @throws NotFoundException
   * @returns {Promise<DeleteResultType>}
   */
  async remove(idTravelType: number): Promise<DeleteResultType> {
    try {
      const travelType = await this.findOne(idTravelType);

      if (!travelType) {
        throw new NotFoundException(
          `Travel type with id '${idTravelType}' not found`,
        );
      }
      return { deleted: await this.travelTypeRepository.delete(travelType) };
    } catch (error) {
      throw new NotFoundException(
        `Travel type with id '${idTravelType}' not found`,
      );
    }
  }
}
