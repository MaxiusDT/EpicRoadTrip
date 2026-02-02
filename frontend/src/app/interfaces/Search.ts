import {Trip} from "../entities/trip.entity";

export interface Search {
  id?: number
  userId: number
  trip: Trip
  dateDebut: string
  depart: string
  arrive: string
  x: string
  y: string
  arriveCode: string
}
