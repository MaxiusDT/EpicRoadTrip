import { Controller, UseFilters } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking } from './entities/booking.entity';
import { HttpExceptionFilter } from '../filters/exception.filter';

/**
 * Controller for Booking
 * @class BookingController
 * @constructor BookingController constructor
 * @param {BookingService} bookingService BookingService instance
 * @method create Create a booking for a trip
 * @method findAll Find all bookings for all trips
 * @method findOne Find a booking for a trip
 * @method update Update a booking for a trip
 * @method remove Remove a booking for a trip
 */
@Controller()
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  /**
   * Create a booking for a trip
   * @param createBookingDto
   * @returns Promise of created booking for a trip
   */
  @MessagePattern('createBooking')
  create(@Payload() createBookingDto: CreateBookingDto) {
    return this.bookingService.create(createBookingDto);
  }

  /**
   * Find all bookings for all trips
   * @method findAll
   * @returns Promise of all bookings for all trips
   */
  @MessagePattern('findAllBooking')
  findAll() {
    return this.bookingService.findAll();
  }

  /**
   * Find a booking for a trip
   * @param idTrip
   * @param idUser
   * @returns Promise of a booking for a trip
   */
  @UseFilters(new HttpExceptionFilter())
  @MessagePattern('findOneBooking')
  findOne(@Payload() idTrip: number, idUser: number) {
    return this.bookingService.findOne(idTrip, idUser);
  }
  /**
   * Update a booking for a trip
   * @param data
   * @returns  Promise of updated booking for a trip
   */
  @MessagePattern('updateBooking')
  update(
    @Payload()
    data: {
      idTrip: number;
      idUser: number;
      updateBookingDto: UpdateBookingDto;
    },
  ) {
    const { idTrip, idUser, updateBookingDto } = data;
    return this.bookingService.update(idTrip, idUser, updateBookingDto);
  }

  /**
   * Remove a booking for a trip
   * @returns Promise of removed booking for a trip
   * @param data
   * @returns Promise of removed booking for a trip.
   */
  @MessagePattern('removeBooking')
  remove(@Payload() data: { idTrip: number; idUser: number }) {
    return this.bookingService.remove(data.idTrip, data.idUser);
  }

  @MessagePattern('findAllBookingsByUserId')
  findAllBookingsByUserId(@Payload() userId: number): Promise<Booking[]> {
    return this.bookingService.findAllBookingsByUserId(userId);
  }
}
