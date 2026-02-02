import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking } from './entities/booking.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TripService } from '../trip/trip.service';
import { RpcException } from '@nestjs/microservices/exceptions';

/**
 * Service for handling bookings.
 * @class BookingService
 * @constructor BookingService constructor
 * @param {Repository<Booking>} bookingRepository Repository instance for Booking
 * @param {TripService} tripServices TripService instance
 * @method create Create a booking for a trip
 * @method findAll Find all bookings for all trips
 * @method findOne Find a booking for a trip
 * @method update Update a booking for a trip
 * @method remove Remove a booking for a trip
 */
@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    private readonly tripService: TripService,
  ) {}

  /**
   * Create a booking for a trip.
   * @param createBookingDto  - The booking details.
   * @returns A Promise that resolves to the result of the 'create' request.
   */
  async create(createBookingDto: CreateBookingDto) {
    const { idUser, nbPeople, idTrip } = createBookingDto;
    const trip = await this.tripService.findOne(idTrip);

    if (!trip) {
        throw new NotFoundException(`Trip with ID ${idTrip} does not exist.`)
    }

      const newBooking = this.bookingRepository.create({
        trip,
        idUser,
        nbPeople,
      });
      await this.bookingRepository.save(newBooking);

      return newBooking

  }

  /**
   * Find all bookings for all trips.
   * @returns A Promise that resolves to the result of the 'find' request.
   */
  async findAll() {
    return await this.bookingRepository.find();
  }
  /**
   * Find a booking for a trip.
   * @param idTrip
   * @param idUser
   * @returns A Promise that resolves to the result of the 'findOne' request.
   */
  async findOne(idTrip: number, idUser: number) {
    const trip = await this.tripService.findOne(idTrip);
    if (!trip) {
      throw new NotFoundException(`Trip with id '${idTrip}' not found`);
    }

    const booking = await this.bookingRepository.findOne({
      where: {
        trip: trip,
        idUser: idUser,
      },
    });

    if (!booking || booking == null) {
      throw new NotFoundException(
        `Booking with idTrip '${idTrip}' and idUser '${idUser}' not found`,
      );
    }
    return booking;
  }

  /**
   * Update a booking for a trip.
   * @param { number } idTrip
   * @param { number } idUser
   * @param { UpdateBookingDto } updateBookingDto  - The booking details to update.
   * @returns A Promise that resolves to the result of the 'update' request.
   */
  async update(
    idTrip: number,
    idUser: number,
    updateBookingDto: UpdateBookingDto,
  ) {
    const booking = await this.findOne(idTrip, idUser);

    if (!booking) {
      throw new NotFoundException(
        `Booking with idTrip '${idTrip}' and idUser '${idUser}' not found`,
      );
    }
    
    booking.nbPeople = updateBookingDto.nbPeople;
  
    
   await this.bookingRepository.save(booking);

    return booking;
  }

  /**
   *  Remove a booking for a trip.
   * @param { number } idTrip
   * @param { number } idUser
   * @returns A Promise that resolves to the result of the 'remove' request.
   */
  async remove(idTrip: number, idUser: number) {
    const booking = await this.findOne(idTrip, idUser);
    if (!booking) {
      throw new NotFoundException(
        `Booking with idTrip '${idTrip}' and idUser '${idUser}' not found`,
      );
    }

    await this.bookingRepository.remove(booking);

    return {"deleted": true}
  }

  findAllBookingsByUserId(userId: number): Promise<Booking[]> {
    return this.bookingRepository.find({
      where: { idUser: userId },
      relations: ['trip', 'trip.travelType']
    });
  }
}
