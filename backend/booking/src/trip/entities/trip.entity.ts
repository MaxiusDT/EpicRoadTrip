import { Booking } from '../../booking/entities/booking.entity';
import { TravelType } from '../../travel-type/entities/travel-type.entity';
import {
  Column,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Search } from '../../search/entities/search.entity';

/**
 * The entity Trip.
 * @class Trip - Entity.
 * @param idTrip - The identifier, primary key.
 * @param startDate - The date of the beginning of the trip.
 * @param endDate - The date of the end of the trip.
 * @param departure - The beginning location of the trip.
 * @param arrival - The end location of the trip.
 * @param price - The price of the trip.
 * @param travelType - The travel type used to go from the departure to the arrival.
 * @param bookings - All the bookings linked to the trip.
 * @param searchs - All the searchs linked to the trip.
 */
@Entity()
@Index(['startDate', 'departure', 'arrival'])
export class Trip {
  @PrimaryGeneratedColumn()
  idTrip: number;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column()
  departure: string;

  @Column()
  arrival: string;

  @Column({ nullable: true })
  arrivalCode: string;

  @Column()
  price: number;

  @ManyToOne(() => TravelType, (travelType) => travelType.trips)
  travelType: TravelType;

  @OneToMany(() => Booking, (booking) => booking.trip)
  bookings: Booking[];

  @OneToMany(() => Search, (search) => search.trip)
  searchs: Search[];
}
