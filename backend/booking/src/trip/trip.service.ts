import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Trip } from './entities/trip.entity';
import { TravelTypeService } from '../travel-type/travel-type.service';
// import { CreateBookingDto } from '../booking/dto/create-booking.dto';
// import { BookingService } from '../booking/booking.service';

/**
 * Service for Trip entity.
 * @class TripService
 * @constructor TripService constructor
 * @param {Repository<Trip>} tripRepository Repository instance
 * @param {TravelTypeService} travelTypeService TravelTypeService instance
 * @method create Create a trip
 * @method findAll Find all trips
 * @method findOne Find a trip
 * @method update Update a trip
 * @method remove Remove a trip
 */
@Injectable()
export class TripService {
  constructor(
    @InjectRepository(Trip)
    private readonly tripRepository: Repository<Trip>,
    private readonly travelTypeService: TravelTypeService,
  ) {}

  /**
   * Create a trip.
   * @param idTravelType  The id of the travel type
   * @param createTripDto  The trip details
   * @return A Promise that resolves to the result of the 'create' request.
   */
  async create(
    // idTravelType: number,
    createTripDto: CreateTripDto,
    // createBookingDto?: CreateBookingDto,
  ) {
    const {
      startDate,
      endDate,
      departure,
      arrival,
      price,
      idTravelType,
      arrivalCode,
    } = createTripDto;

    const travelType = await this.travelTypeService.findOne(idTravelType);
    if (!travelType) {
      throw new NotFoundException(
        `TravelType with id '${idTravelType}' not found`,
      );
    }

    const newTrip = this.tripRepository.create({
      startDate,
      endDate,
      departure,
      arrival,
      price,
      arrivalCode,
      // travelType,
    });

    return await this.tripRepository.save(newTrip);
  }

  /**
   * Find all trips.
   * @returns A Promise that resolves to the result of the 'findAll' request.
   */
  async findAll() {
    return await this.tripRepository.find();
  }

  /**
   * Find a trip.
   * @param idTrip The id of the trip to find.
   * @returns A Promise that resolves to the result of the 'findOne' request.
   */
  async findOne(idTrip: number) {
    const trip = await this.tripRepository.findOne({ where: { idTrip } });
    if (!trip) {
      throw new NotFoundException(`Trip with id '${idTrip}' not found`);
    }
    return trip;
  }

  /**
   * Update a trip.
   * @param idTrip
   * @param updateTripDto
   * @returns A Promise that resolves to the result of the 'update' request.
   */
  async update(idTrip: number, updateTripDto: UpdateTripDto) {
    const trip = await this.findOne(idTrip);
    console.log('Trip:', trip);
    if (!trip) {
      throw new NotFoundException(`Trip with id '${idTrip}' not found`);
    }

    Object.keys(updateTripDto).forEach((key) => {
      if (updateTripDto[key] !== undefined) {
        trip[key] = updateTripDto[key];
      }
    });

    await this.tripRepository.save(trip);
    return trip;
  }
  /**
   * Remove a trip.
   * @param idTrip
   * @returns A Promise that resolves to the result of the 'remove' request.
   */
  async remove(idTrip: number) {
    const trip = await this.findOne(idTrip);

    if (!trip) {
      throw new NotFoundException(`Trip with id '${idTrip}' not found`);
    }

    return await this.tripRepository.remove(trip);
  }

  /**
   * Find trip by cities and date
   * @param arrival
   * @param departure
   * @param startDate
   */
  findAllByCitiesAndDate(arrival: string, departure: string, startDate: Date) {
    return this.tripRepository.find({
      where: {
        startDate,
        arrival,
        departure,
      },
      relations: {
        travelType: true,
      },
      select: {
        travelType: {
          idTravelType: true,
          travelType: true,
        },
      },
    });
  }
}
