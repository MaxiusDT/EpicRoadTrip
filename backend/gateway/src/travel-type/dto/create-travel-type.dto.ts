import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTravelTypeDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'Train',
  })
  travelType: string;

}
