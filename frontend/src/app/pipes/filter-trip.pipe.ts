import { Pipe, PipeTransform } from '@angular/core';
import {Trip} from "../entities/trip.entity";
import {TravelType} from "../entities/travelType.entity";
import {TravelTypeEnum} from "../interfaces/TravelType.enum";

@Pipe({
  name: 'filterTrip',
  standalone: true
})
export class FilterTripPipe implements PipeTransform {

  transform(trips: Trip[], priceLimit?: number, travelType?: TravelTypeEnum): Trip[] {
    return trips.filter((trip: Trip) => {
      const priceMatch: boolean = priceLimit ? trip.price <= priceLimit : true;
      const typeMatch: boolean = travelType ? trip.travelType.travelType === travelType : true;
      return priceMatch && typeMatch;
    });
  }

}
