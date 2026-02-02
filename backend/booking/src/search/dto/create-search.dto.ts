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
    userId: number

    trip: number

    dateDebut: string
    depart: string
    arrive: string
    x: string
    y: string
    arriveCode: string
}
