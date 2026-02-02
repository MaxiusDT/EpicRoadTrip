import { Body, Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { TripService } from './trip.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';

/**
 * Controller for Trip entity.
 * @class TripController
 * @constructor TripController constructor
 * @param {TripService} tripService TripService instance
 * @method create Create a trip
 * @method findAll Find all trips
 * @method findOne Find a trip
 * @method update Update a trip
 * @method remove Remove a trip
 */
@Controller()
export class TripController {
  constructor(private readonly tripService: TripService) {}

  /**
   * Create a trip.
   * @param idTravelType
   * @param createTripDto
   */
  @MessagePattern('createTrip')
  create(@Body() createTripDto: CreateTripDto) {
    return this.tripService.create(createTripDto);
  }
  /**
   * Find all trips.
   * @returns A Promise that resolves to the result of the 'find' request.
   */
  @MessagePattern('findAllTrip')
  findAll() {
    return this.tripService.findAll();
  }

  /**
   * Find a trip.
   * @param idTrip - The id of the trip to find.
   * @returns A Promise that resolves to the result of the 'findOne' request.
   */
  @MessagePattern('findOneTrip')
  findOne(@Payload() idTrip: number) {
    return this.tripService.findOne(idTrip);
  }

  /**
   * Update a trip.
   * @param data - The id of the trip to update and the trip details.
   * @returns A Promise that resolves to the result of the 'update' request.
   */
  @MessagePattern('updateTrip')
  update(@Payload() data: { idTrip: number; updateTripDto: UpdateTripDto }) {
    const { idTrip, updateTripDto } = data;
    return this.tripService.update(idTrip, updateTripDto);
  }

  /**
   * Remove a trip.
   * @param idTrip
   * @returns A Promise that resolves to the result of the 'remove' request.
   */
  @MessagePattern('removeTrip')
  remove(@Payload() idTrip: number) {
    return this.tripService.remove(idTrip);
  }

  @MessagePattern('findAllByCitiesAndDate')
  findAllByCitiesAndDate(
    @Payload() data: { arrival: string; departure: string; startDate: Date },
  ) {
    return this.tripService.findAllByCitiesAndDate(
      data.arrival,
      data.departure,
      data.startDate,
    );
  }
}
