import { Body, Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TravelTypeService } from './travel-type.service';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';

/**
 * Controller for TravelType
 * @class TravelTypeController
 * @constructor TravelTypeController constructor
 * @param {TravelTypeService} travelTypeService TravelTypeService instance
 * @method create - Create a travel type
 * @method findAll - Find all travel types
 * @method findOne - Find a travel type
 * @method update - Update a travel type
 * @method remove - Remove a travel type
 */
@Controller()
export class TravelTypeController {
  constructor(private readonly travelTypeService: TravelTypeService) {}

  /**
   * Create a travel type.
   * @param createTravelTypeDto - The travel type details.
   * @returns A new travel type created based on the DTO values (Promise).
   */
  @MessagePattern('createTravelType')
  create(@Payload() createTravelTypeDto: CreateTravelTypeDto) {
    return this.travelTypeService.create(createTravelTypeDto);
  }

  /**
   * Find all travel types.
   * @returns All travel types (Promise).
   */
  @MessagePattern('findAllTravelType')
  findAll() {
    return this.travelTypeService.findAll();
  }

  /**
   * Find one travel type.
   * @param idTravelType 
   * @returns The travel type found with the 'idTravelType' (Promise).
   */
  @MessagePattern('findOneTravelType')
  findOne(@Payload() idTravelType: number) {
    return this.travelTypeService.findOne(idTravelType);
  }

  /**
   * Update a travel type.
   * @param data:{ id: number, updateTravelTypeDto: UpdateTravelTypeDto }
   * @returns The travel type with 'id' updated based on the DTO values (Promise).
   */
  @MessagePattern('updateTravelType')
  update(
    @Body()
    data: {
      id: number;
      updateTravelTypeDto: UpdateTravelTypeDto;
    },
    ) {
    const { id, updateTravelTypeDto } = data;
    return this.travelTypeService.update(id, updateTravelTypeDto);
  }

  /**
   * Remove a travel type.
   * @param idTravelType - The id of the travel type to remove. 
   * @returns Nothing if the travel type has been deleted or a 404 error if the travel type was not found.
   */
  @MessagePattern('removeTravelType')
  remove(@Payload() idTravelType: number) {
    return this.travelTypeService.remove(idTravelType);
  }
}
