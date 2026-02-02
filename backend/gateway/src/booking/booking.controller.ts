import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { BookingService } from './booking.service';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

/**
 * Controller for Booking
 * @class BookingController
 * @constructor BookingController constructor
 * @param {BookingService} bookingService BookingService instance
 * @method createBooking Create a booking for a trip
 * @method findAllBookings Find all bookings for all trips
 * @method findOneBooking Find a booking for a trip
 * @method updateBooking Update a booking for a trip
 * @method removeBooking Remove a booking for a trip
 */
@Controller('booking')
@ApiTags('Booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  /**
   * Create a booking for a trip
   * @param createBookingDto
   * @returns Promise of created booking for a trip
   */
  @Post()
  @ApiOperation({ summary: 'Create a booking', tags: ['Booking'] })
  @ApiBody({ type: CreateBookingDto })
  @ApiResponse({
    status: 201,
    description: 'The booking has been successfully created.',
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  createBooking(
    @Body()
    createBookingDto: CreateBookingDto,
  ) {
    return this.bookingService.createBooking(createBookingDto);
  }

  @Get('user/:id')
  @ApiOperation({
    summary: 'Retrieve all bookings by user ID',
    tags: ['Booking'],
  })
  @ApiResponse({ status: 200, description: 'The booking details.' })
  @ApiResponse({ status: 404, description: 'Booking not found.' })
  findAllBookingsByUserId(@Param('id') idUser: number) {
    return this.bookingService.findAllBookingsByUserId(idUser);
  }

  @Delete(':idTrip/:idUser')
  @ApiOperation({
    summary: 'Remove a booking by trip ID and user ID',
    tags: ['Booking'],
  })
  @ApiResponse({
    status: 200,
    description: 'The booking has been successfully removed.',
  })
  @ApiResponse({ status: 404, description: 'Booking not found.' })
  removeBooking(
    @Param('idTrip') idTrip: number,
    @Param('idUser') idUser: number,
  ) {
    return this.bookingService.removeBooking(idTrip, idUser);
  }

  /**
   * Find all bookings for all trips
   * @method findAll
   * @returns Promise of all bookings for all trips
   */
  @Get()
  @ApiOperation({ summary: 'Retrieve all bookings' })
  @ApiResponse({ status: 200, description: 'A list of bookings.' })
  getAllBookings() {
    return this.bookingService.getAllBookings();
  }

  /**
   * Find a booking for a trip
   * @param idTrip
   * @param idUser
   * @returns Promise of a booking for a trip
   */
  @Get(':idTrip/:idUser')
  @ApiOperation({
    summary: 'Retrieve a booking by trip ID and user ID',
    tags: ['Booking'],
  })
  @ApiResponse({ status: 200, description: 'The booking details.' })
  @ApiResponse({ status: 404, description: 'Booking not found.' })
  getOneBooking(
    @Param('idTrip') idTrip: number,
    @Param('idUser') idUser: number,
  ) {
    try {
      return this.bookingService.getOneBooking(idTrip, idUser);
    } catch (exception) {
      throw NotFoundException;
    }
  }

  /**
   * Update a booking for a trip
   * @param data
   * @returns  Promise of updated booking for a trip
   */
  @Patch(':idTrip/:idUser')
  @ApiOperation({
    summary: 'Update a booking by trip ID and user ID',
    tags: ['Booking'],
  })
  @ApiBody({ type: UpdateBookingDto })
  @ApiResponse({
    status: 200,
    description: 'The booking has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Booking not found.' })
  updateBooking(
    @Param('idTrip') idTrip: number,
    @Param('idUser') idUser: number,
    @Body() updateBookingDto: UpdateBookingDto,
  ) {
    try {
      return this.bookingService.updateBooking(
        idTrip,
        idUser,
        updateBookingDto,
      );
    } catch (exception) {
      throw NotFoundException;
    }
  }
}
