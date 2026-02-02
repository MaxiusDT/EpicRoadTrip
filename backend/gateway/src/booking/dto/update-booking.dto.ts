import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Data transfer object (DTO) with expected fields for updating a booking.
 * @class UpdateBookingDto - Data transfer object.
 * @param nbPeople - The number of people linked to this booking.
 */

export class UpdateBookingDto {
  @IsNotEmpty()
  @ApiProperty({
    example: 1,
  })
  nbPeople: number;
}
