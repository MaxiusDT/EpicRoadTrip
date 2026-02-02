import {TravelType} from "./travelType.entity";

export interface Trip {

  idTrip: number;

  startDate: Date;

  endDate: Date;

  departure: string;

  arrival: string;


  arrivalCode?: string;

  price: number;

  travelType: TravelType;
}
