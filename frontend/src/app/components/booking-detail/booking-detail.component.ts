import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Params} from "@angular/router";
import {Booking} from "../../entities/booking.entity";
import {BookingService} from "../../services/booking.service";

@Component({
  selector: 'app-booking-detail',
  templateUrl: './booking-detail.component.html',
  standalone: true,
  styleUrl: './booking-detail.component.css'
})
export class BookingDetailComponent implements OnInit {

  booking!: Booking;

  constructor(
    private _activatedRoute: ActivatedRoute,
    private bookingService: BookingService
    ) {
  }

  ngOnInit(): void {
    // this._activatedRoute.params.subscribe((params: Params) => {
    //   this.bookingService.getBookingById(params["id"]).subscribe({
    //     next: (value: Booking) => this.booking = value
    //   })
    // });
  }


}
