import { ApiProperty } from '@nestjs/swagger';

export class EventsDto {
  /**
   * The code postal of city where the event is taking place.
   * @example '31000'
   * @default ''
   */
  @ApiProperty({ example: '31000', required: false, default: '' })
  city?: string;

  /**
   * A keyword associated with the event.
   * @example 'Cinéma'
   * @default ''
   */
  @ApiProperty({ example: 'Cinéma', required: false, default: '' })
  keyword?: string;
}
