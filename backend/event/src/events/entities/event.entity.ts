import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { EventType } from './eventType.entity';


/**
 * The entity event.
 * @class Event - Entity.
 * @param id - The identifier, primary key.
 * @param address
 * @param city 
 * @param country 
 * @param description 
 * @param title
 * @param stars - A rate 1->5 of the event.
 * @param stardDate
 * @param endDate
 * @param startTime - The time when the event begins.
 * @param endTime - The time when the event ends.
 * @param eventType - The type of event: museum, festival...
 */
@Entity()
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  address: string;

  @Column()
  city: string;

  @Column()
  country: string;

  @Column()
  description: string;

  @Column()
  title: string;

  @Column()
  stars: number;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column('time', { name: 'startTime' })
  startTime: Date;

  @Column('time', { name: 'endTime' })
  endTime: Date;

  @OneToMany(() => EventType, (eventType) => eventType.event)
  eventType: Array<EventType>;
}
