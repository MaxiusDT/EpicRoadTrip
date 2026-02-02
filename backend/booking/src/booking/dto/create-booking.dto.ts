import { IsNotEmpty, IsNumber } from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields for creating a booking.
 * @class CreateBookingDto - Data transfer object.
 * @param idUser - The identifier of the user linked to this booking.
 * @param nbPeople - The number of people linked to this booking.
 * @param idTrip - The identifier of the trip linked to this booking
 */

export class CreateBookingDto {
  @IsNotEmpty()
  @IsNumber()
  idUser: number;

  @IsNotEmpty()
  @IsNumber()
  nbPeople: number;

  @IsNotEmpty()
  @IsNumber()
  idTrip: number;
}
