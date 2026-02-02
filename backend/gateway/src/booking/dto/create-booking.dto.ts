import { IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Data transfer object (DTO) with the properties to create a booking.
 * @class CreateBookingDto
 * @constructor CreateBookingDto constructor
 * @param {number} idUser The id of the user
 * @param {number} nbPeople The number of people
 * @example new CreateBookingDto(1, 1)
 */
export class CreateBookingDto {
  @IsNotEmpty()
  @ApiProperty({
    example: 1,
    required: true,
  })
  idUser: number;

  @IsNotEmpty()
  @ApiProperty({
    example: 1,
    required: true,
  })
  nbPeople: number;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    example: 2,
    description: 'The ID of an existing trip',
    required: true,
  })
  idTrip: number;
}
