import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TripService } from './trip.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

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
 * @example new TripController(tripService)
 */
@Controller('trip')
@ApiTags('Trip')
export class TripController {
  constructor(private readonly tripService: TripService) {}

  /**
   * Create a trip.
   * @param createTripDto The trip details
   * @returns A Promise that resolves to the result of the 'create' request.
   */
  @Post()
  create(@Body() createTripDto: CreateTripDto) {
    return this.tripService.create(createTripDto);
  }

  /**
   * Find all trips.
   * @returns A Promise that resolves to the result of the 'findAll' request.
   */
  @Get()
  findAll() {
    try {
      return this.tripService.findAll();
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  @Get('/findAllByCities')
  @ApiOperation({ summary: 'Get All trip by cities and date', tags: ['GET'] })
  findAllByCitiesAndDate(
    @Query('arrival') arrival: string,
    @Query('departure') departure: string,
    @Query('startDate') startDate: Date,
  ) {
    return this.tripService.findAllByCitiesAndDate(
      arrival,
      departure,
      startDate,
    );
  }

  /**
   * Find a trip.
   * @param id  The id of the trip to find.
   * @returns A Promise that resolves to the result of the 'findOne' request.
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tripService.findOne(+id);
  }

  /**
   * Update a trip.
   * @param { string } id
   * @param { createTripDto } createTripDto
   * @example update(1, new createTripDto())
   * @returns A Promise that resolves to the result of the 'update' request.
   */
  @Patch(':id')
  update(@Param('id') id: string, @Body() createTripDto: CreateTripDto) {
    try {
      return this.tripService.update(+id, createTripDto);
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
  /**
   * Remove a trip.
   * @param id The id of the trip to remove.
   * @returns A Promise that resolves to the result of the 'remove' request.
   */
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tripService.remove(+id);
  }
}
