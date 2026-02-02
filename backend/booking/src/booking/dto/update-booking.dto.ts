import { IsNotEmpty, IsNumber } from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields for updating a booking.
 * @class UpdateBookingDto - Data transfer object.
 * @param nbPeople - The number of people linked to this booking.
 */


export class UpdateBookingDto {
  @IsNotEmpty()
  @IsNumber()
  nbPeople: number;
}