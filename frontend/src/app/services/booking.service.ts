import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Trip} from "../entities/trip.entity";
import {Observable} from "rxjs";
import {Booking} from "../entities/booking.entity";
import {AuthService} from "./auth.service";

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  constructor(private http: HttpClient, private authService: AuthService) {
  }

  public getTrips(
    cityDepart: string,
    cityArrive: string,
    dateDepart: string,
  ): Observable<Array<Trip>> {

    return this.http.get<Array<Trip>>("/trip/findAllByCities?departure=" + cityDepart + "&arrival=" + cityArrive + "&startDate=" + dateDepart);
  }

  public getBookings(): Observable<Array<Booking>> {
    const token = this.authService.getDecodedToken()

    if (token)
      return this.http.get<Array<Booking>>(`/booking/user/${token.idUser}`);
    else
      throw new Error(`Unrecognized token ${token}`);
  }

  public getBookingById(id: string): Observable<Booking> {
    return this.http.get<Booking>("")
  }

  public makeBooking(booking: any): Observable<Booking> {

    return this.http.post<Booking>("/booking", booking)
  }

  removeBooking(trip: number): Observable<void> {
    const token = this.authService.getDecodedToken()

    if (token)
      return this.http.delete<void>(`/booking/${trip}/${token.idUser}`);
    else
      throw new Error(`Unrecognized token ${token}`);
  }
}
