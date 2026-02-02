import {Column, Entity, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {Trip} from "../../trip/entities/trip.entity";

/**
 * Search entity.
 * @class Search - Entity.
 * @param id - The identifier, primary key.
 * @param userId - The identifier of the user linked to this search
 * @param trip - The identifier of the trip linked to this search
 * @param dateDebut - startDate of the trip search
 * @param depart - Beginning location of the trip
 * @param arrive - Arrival location of the trip (city)
 * @param x - X coordinates
 * @param y - Y coordinates
 * @param arriveCode - Postal code of the arrival location
 */
@Entity()
export class Search {

    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Trip, trip => trip.searchs)
    trip: Trip;

    @Column()
    userId: number;

    @Column()
    dateDebut: Date;

    @Column()
    depart: string

    @Column()
    arrive: string

    @Column()
    x: string
    @Column()
    y: string
    @Column()
    arriveCode: string
}
