import { Inject, Injectable } from '@nestjs/common';
import { CreateTripDto } from './dto/create-trip.dto';
import { ClientProxy } from '@nestjs/microservices/client/client-proxy';
import { UpdateTripDto } from './dto/udate-trip.dto';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

/**
 * Service for Trip entity.
 * @class TripService
 * @constructor TripService constructor
 * @param {ClientProxy} bookingClient ClientProxy instance
 * @method create Create a trip
 * @method findAll Find all trips
 * @method findOne Find a trip
 * @method update Update a trip
 * @method remove Remove a trip
 * @example new TripService(bookingClient)
 */
@Injectable()
export class TripService {
  constructor(@Inject('BOOKING') private readonly bookingClient: ClientProxy) {}
  /**
   * Create a trip.
   * @param { CreateTripDto } createTripDto
   * @returns A Promise that resolves to the result of the 'create_trip' request.
   */
  create(createTripDto: CreateTripDto) {
    try {
      return this.bookingClient.send('createTrip', createTripDto);
    } catch (e) {
      console.log(e);
    }
  }

  /**
   * Find all trips.
   * @returns A Promise that resolves to the result of the 'find_all_trip' request.
   */
  findAll() {
    return this.bookingClient.send('findAllTrip', {});
  }

  /**
   * Find a trip.
   * @param id  The id of the trip to find.
   * @returns A Promise that resolves to the result of the 'find_one_trip' request.
   */
  findOne(id: number) {
    return this.bookingClient.send('findOneTrip', id);
  }

  /**
   * Update a trip.
   * @param id
   * @param updateTripDto
   * @returns A Promise that resolves to the result of the 'update_trip' request.
   */
  update(id: number, updateTripDto: UpdateTripDto) {
    try {
      return this.bookingClient.send('updateTrip', { id, updateTripDto });
    } catch (e) {
      console.log(e);
    }
  }

  /**
   * Remove a trip.
   * @param id  The id of the trip to remove.
   * @returns A Promise that resolves to the result of the 'remove_trip' request.
   */
  @ApiOperation({ summary: 'Remove a trip' })
  @ApiParam({
    name: 'id',
    description: 'The id of the trip to remove',
    type: 'number',
  })
  @ApiResponse({
    status: 200,
    description: 'The trip has been successfully removed',
  })
  @ApiResponse({ status: 404, description: 'Trip not found' })
  remove(id: number) {
    return this.bookingClient.send('removeTrip', id);
  }

  /**
   * Find all trips by cities and date.
   * @param arrival The arrival city.
   * @param departure The departure city.
   * @param startDate The start date of the trip.
   * @returns A Promise that resolves to the result of the 'findAllByCitiesAndDate' request.
   */
  @ApiOperation({ summary: 'Find all trips by cities and date' })
  @ApiParam({
    name: 'arrival',
    description: 'The arrival city',
    type: 'string',
  })
  @ApiParam({
    name: 'departure',
    description: 'The departure city',
    type: 'string',
  })
  @ApiParam({
    name: 'startDate',
    description: 'The start date of the trip',
    type: 'string',
    format: 'date',
  })
  @ApiResponse({ status: 200, description: 'Successfully retrieved trips' })
  findAllByCitiesAndDate(arrival: string, departure: string, startDate: Date) {
    return this.bookingClient.send('findAllByCitiesAndDate', {
      arrival,
      departure,
      startDate,
    });
  }
}
