import { Trip } from '../../trip/entities/trip.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

/**
 * The entity TravelType.
 * @class TravelType - Entity.
 * @param idTravelType - The identifier, primary key.
 * @param travelType - The name of the travel type such as plane, car...
 * @param trips - All trips that are using the travel type itself.
 */
@Entity()
export class TravelType {
  @PrimaryGeneratedColumn()
  idTravelType: number;

  @Column()
  travelType: string;

  @OneToMany(() => Trip, (trip) => trip.travelType)
  trips: Trip[];
}
