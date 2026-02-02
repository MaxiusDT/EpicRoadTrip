import { IsNotEmpty, IsString } from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields for updating a travel type.
 * @class CreateTravelTypeDto - Data transfer object.
 * @param travelType - The name of the travel type such as plane, car...
 */

export class UpdateTravelTypeDto {
  @IsNotEmpty()
  @IsString()
  travelType: string;
}
