import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateTravelTypeDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({
      example: 'Train',
    })
    travelType: string;
  
}
