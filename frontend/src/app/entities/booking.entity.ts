import {Trip} from "./trip.entity";

export interface Booking {

  id: number

  trip: Trip;

  idUser: number;

  nbPeople: number;
}
