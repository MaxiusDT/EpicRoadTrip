import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Trip } from '../../trip/entities/trip.entity';

/**
 * The entity Booking.
 * @class Booking - Entity.
 * @param id - The identifier, primary key.
 * @param trip - All the trips linked to this booking.
 * @param idUser - The user linked to this booking.
 * @param nbPeople - The number of people envolved in this booking.
 */
@Entity()
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Trip, (trip) => trip.bookings)
  trip: Trip;

  @Column()
  idUser: number;

  @Column()
  nbPeople: number;
}
