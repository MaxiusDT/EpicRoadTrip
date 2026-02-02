import { IsString, IsNumber, IsNotEmpty, IsDateString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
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
  @ApiProperty({
    example: '2024-04-23',
    description: 'The start date of the trip',
  })
  startDate: Date;

  @IsNotEmpty()
  @IsDateString()
  @ApiProperty({
    example: '2024-04-27',
    description: 'The end date of the trip',
  })
  endDate: Date;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'Toulouse',
    description: 'The departure location of the trip',
  })
  departure: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'Paris',
    description: 'The arrival location of the trip',
  })
  arrival: string;

  @IsOptional()
  @IsString()
  @ApiProperty({
    example: '75001',
    description: 'The arrival location code of the trip',
  })
  arrivalCode: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 100, description: 'The price of the trip' })
  price: number;

  // @IsNotEmpty()
  // @IsNumber()
  // @ApiProperty({ example: 1, description: 'The id of the travel type' })
  // idTravelType: number;

  // @ValidateNested({ each: true })
  // @Type(() => CreateBookingDto)
  // @ApiProperty({
  //   description: 'The bookings for the trip',
  //   required: false,
  // })
  // bookings?: CreateBookingDto[];
}
