import { Type } from 'class-transformer';
import {
  IsString,
  IsNumber,
  IsNotEmpty,
  IsDateString,
  ValidateNested,
  IsOptional,
} from 'class-validator';
import { CreateBookingDto } from '../../booking/dto/create-booking.dto';

/**
 * Data transfer object (DTO) with expected fields for creating a trip.
 * @class CreateTripDto - Data transfer object.
 * @param startDate - The start date of the trip.
 * @param endDate - The end date of the trip.
 * @param departure - The departure location of the trip.
 * @param arrival - The arrival location of the trip.
 * @param price - The price of the trip.
 * @param idTravelType - The id of the travel type.
 * @param bookings - The bookings for the trip.
 */
export class CreateTripDto {
  @IsNotEmpty()
  @IsDateString()
  startDate: Date;

  @IsNotEmpty()
  @IsDateString()
  endDate: Date;

  @IsNotEmpty()
  @IsString()
  departure: string;

  @IsNotEmpty()
  @IsString()
  arrival: string;

  @IsOptional()
  @IsString()
  arrivalCode: string;

  @IsNotEmpty()
  @IsNumber()
  price: number;

  @IsNumber()
  idTravelType: number;

  @ValidateNested({ each: true })
  @Type(() => CreateBookingDto)
  bookings: CreateBookingDto[];
}
