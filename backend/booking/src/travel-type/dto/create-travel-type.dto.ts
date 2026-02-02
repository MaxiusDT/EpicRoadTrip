import { IsNotEmpty, IsString } from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields for creating a travel type.
 * @class CreateTravelTypeDto - Data transfer object.
 * @param travelType - The name of the travel type such as plane, car...
 */

export class CreateTravelTypeDto {
  @IsNotEmpty()
  @IsString()
  travelType: string;
}
