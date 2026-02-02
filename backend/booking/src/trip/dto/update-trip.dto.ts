import { IsString, IsOptional, IsNumber, IsDate } from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields for updating a trip.
 * @class UpdateTripDto - Data transfer object.
 * @param startDate - The start date of the trip.
 * @param endDate - The end date of the trip.
 * @param departure - The departure location of the trip.
 * @param arrival - The arrival location of the trip.
 * @param price - The price of the trip.
 */
export class UpdateTripDto {
  @IsOptional()
  @IsDate()
  startDate?: Date;

  @IsOptional()
  @IsDate()
  endDate?: Date;

  @IsOptional()
  @IsString()
  departure?: string;

  @IsOptional()
  @IsString()
  arrival?: string;

  @IsOptional()
  @IsNumber()
  price?: number;
}
