import { Inject, Injectable } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';
import { ExceptionInterceptor } from '../exceptions.interceptor';

/**
 * Service for handling bookings.
 * @class BookingService
 * @constructor BookingService constructor
 * @param {ClientProxy} bookingClient ClientProxy instance
 * @method createBooking Create a booking for a trip
 * @method getAllBookings Find all bookings for all trips
 * @method getOneBooking Find a booking for a trip
 * @method updateBooking Update a booking for a trip
 * @method removeBooking Remove a booking for a trip
 */
@Injectable()
export class BookingService {
  constructor(@Inject('BOOKING') private readonly bookingClient: ClientProxy) {}

  /**
   * Create a booking for a trip.
   * @param createBookingDto  - The booking details.
   * @returns A Promise that resolves to the result of the 'create' request.
   */
  async createBooking(createBookingDto: CreateBookingDto) {
    return await lastValueFrom(
      this.bookingClient.send('createBooking', createBookingDto),
    );
  }

  /**
   * Find all bookings for all trips.
   * @returns A Promise that resolves to the result of the 'find' request.
   */
  async getAllBookings() {
    try {
      return await lastValueFrom(this.bookingClient.send('findAllBooking', {}));
    } catch (error) {
      console.error('Error getting all bookings:', error);
      throw error;
    }
  }

  /**
   * Find a booking for a trip.
   * @param idTrip
   * @param idUser
   * @returns A Promise that resolves to the result of the 'findOne' request.
   */
  async getOneBooking(idTrip: number, idUser: number) {
    try {
      return await lastValueFrom(
        this.bookingClient.send('findOneBooking', {
          idTrip: Number(idTrip),
          idUser: Number(idUser),
        }),
      );
    } catch (error) {
      console.error('Error getting one booking:', ExceptionInterceptor, error);
    }
  }

  /**
   * Update a booking for a trip.
   * @param { number } idTrip
   * @param { number } idUser
   * @param { UpdateBookingDto } updateBookingDto  - The booking details to update.
   * @returns A Promise that resolves to the result of the 'update' request.
   */
  async updateBooking(
    idTrip: number,
    idUser: number,
    updateBookingDto: UpdateBookingDto,
  ) {
    try {
      return await lastValueFrom(
        this.bookingClient.send('updateBooking', {
          idTrip,
          idUser,
          updateBookingDto,
        }),
      );
    } catch (error) {
      console.error('Error updating booking:', error);
      throw error;
    }
  }

  /**
   *  Remove a booking for a trip.
   * @param { number } idTrip
   * @param { number } idUser
   * @returns A Promise that resolves to the result of the 'remove' request.
   **/
  async removeBooking(idTrip: number, idUser: number) {
    try {
      return await lastValueFrom(
        this.bookingClient.send('removeBooking', { idTrip, idUser }),
      );
    } catch (error) {
      console.error('Error removing booking:', error);
      throw error;
    }
  }

  /**
   * Find all bookings for a user.
   * @param idUser The user ID.
   * @returns A Promise that resolves to the result of the 'findAllBookingsByUserId' request.
   */
  async findAllBookingsByUserId(idUser: number) {
    return await lastValueFrom(
      this.bookingClient.send('findAllBookingsByUserId', idUser),
    );
  }
}
