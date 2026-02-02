import {IsNotEmpty} from "class-validator";
import {ApiProperty} from "@nestjs/swagger";
/**
 * Data transfer object (DTO) with expected fields for creating a booking.
 * @class CreateSearchDto - Data transfer object.
 * @param userId - The identifier of the user linked to this search.
 * @param trip - The identifier of the trip linked to this search
 * @param dateDebut - startDate of the trip search
 * @param depart - Beginning location of the trip
 * @param arrive - Arrival location of the trip (city)
 * @param x - X coordinates
 * @param y - Y coordinates
 * @param arriveCode - Postal code of the arrival location
 */
export class CreateSearchDto {

    @ApiProperty({
        example: '1',
        required: true,
    })
    @IsNotEmpty()
    userId: number

    @ApiProperty({
        example: '1',
        required: true,
    })
    @IsNotEmpty()
    trip: number

    @ApiProperty({
        example: '2026/10/10',
        required: true,
    })
    @IsNotEmpty()
    dateDebut: string

    @ApiProperty({
        example: 'Toulouse',
        required: true,
    }) @IsNotEmpty()
    depart: string

    @ApiProperty({
        example: 'Paris',
        required: true,
    }) @IsNotEmpty()
    arrive: string

    @ApiProperty({
        example: '43.5959709582, 1.43229378001',
        required: true,
    }) @IsNotEmpty()
    x: string

    @ApiProperty({
        example: '43.5959709582, 1.43229378001',
        required: true,
    }) @IsNotEmpty()
    y: string

    @ApiProperty({
        example: '31000',
        required: true,
    }) @IsNotEmpty()
    arriveCode: string
}
