import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Event } from './event.entity';

/**
 * The type of event entity.
 * @class EventType - Entity.
 * @param id - The identifier, primary key.
 * @param name - The name of the event type.
 * @param event - Event linked to this event type.
 */
@Entity()
export class EventType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => EventType, (eventType) => eventType.event)
  event: Event;
}
