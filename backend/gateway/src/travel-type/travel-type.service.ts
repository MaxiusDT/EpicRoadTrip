import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';

/**
 * Service for the TravelType entity.
 * @class TravelTypeService
 * @constructor TravelTypeService constructor
 * @param {ClientProxy} bookingClient ClientProxy isntance
 * @method create - Create a travel type
 * @method findAll - Find all travel type
 * @method findOne - Find a travel type
 * @method update - Update a travel type
 * @method remove - Remove a travel type
 * @example new TravelTypeService(bookingClient)
 */
@Injectable()
export class TravelTypeService {
  constructor(@Inject('BOOKING') private readonly client: ClientProxy) {}

  /**
   * Create a travel type.
   * @param createTravelTypeDto The travel type details 
   * @returns A promise that resolves the result of the 'createTravelType' request.
   */
  create(createTravelTypeDto: CreateTravelTypeDto) {
    return this.client.send('createTravelType', createTravelTypeDto);
  }

  /**
   * Find all travel types.
   * @returns A Promise that resolves to the result of the 'findAllTravelType' request.
   */
  findAll() {
    return this.client.send('findAllTravelType', {});
  }

  /**
   * Find a travel type.
   * @param id The id of the travel type to find.
   * @returns A Promise that resolves to the result of the 'findOneTravelType' request.
   */
  findOne(id: number) {
    return this.client.send('findOneTravelType', id);
  }

  /**
   * Update a travel type.
   * @param id The id of the travel type to update.
   * @param updateTravelTypeDto The new travel type details.
   * @returns A Promise that resolves to the result of the 'updateTravelType' request.
   */
  update(id: number, updateTravelTypeDto: UpdateTravelTypeDto) {
    return this.client.send('updateTravelType', { id, updateTravelTypeDto });
  }

  /**
   * Remove a travel type.
   * @param id The id of the travel type to remove.
   * @returns A Promise that resolves to the result of the 'removeTravelType' request.
   */
  remove(id: number) {
    return this.client.send('removeTravelType', id );
  }
}
