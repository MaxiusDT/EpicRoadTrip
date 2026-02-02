import { PartialType } from '@nestjs/mapped-types';
import { CreateSearchDto } from './create-search.dto';

/**
 * Data transfer object (DTO) with expected fields for creating a booking.
 * @class UpdateSearchDto - Data transfer object.
*/
export class UpdateSearchDto extends PartialType(CreateSearchDto) {}
