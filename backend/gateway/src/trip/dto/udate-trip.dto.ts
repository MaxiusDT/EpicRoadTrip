import { IsString, IsOptional, IsNumber, IsDate } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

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
  @ApiProperty({ example: '2022-01-01', type: Date })
  @IsOptional()
  @IsDate()
  startDate?: Date;

  @ApiProperty({ example: '2022-01-10', type: Date })
  @IsOptional()
  @IsDate()
  endDate?: Date;

  @ApiProperty({ example: 'New York', type: String })
  @IsOptional()
  @IsString()
  departure?: string;

  @ApiProperty({ example: 'Los Angeles', type: String })
  @IsOptional()
  @IsString()
  arrival?: string;

  @ApiProperty({ example: 100, type: Number })
  @IsOptional()
  @IsNumber()
  price?: number;
}
