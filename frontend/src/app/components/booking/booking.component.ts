import {Component, OnInit} from '@angular/core';
import {BookingService} from "../../services/booking.service";
import {Booking} from "../../entities/booking.entity";
import {DatePipe, NgForOf, NgIf, NgOptimizedImage} from "@angular/common";
import {Search} from "../../interfaces/Search";
import {SearchService} from "../../services/search.service";
import {MatButton} from "@angular/material/button";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";
import jsPDF from "jspdf";
import {MatDialog} from "@angular/material/dialog";
import {ShareComponent} from "../share/share.component";
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [
    NgForOf,
    DatePipe,
    NgIf,
    NgOptimizedImage,
    MatButton
  ],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss'
})
export class BookingComponent implements OnInit {

  bookings: Array<Booking> = []
  searchs: Array<Search> = [];

  constructor(
    private bookingService: BookingService,
    private router: Router,
    private searchService: SearchService,
    private _snackBar: MatSnackBar,
    public dialog: MatDialog,
    private authService: AuthService
  ) {
  }

  ngOnInit(): void {
    this.getSearch()
    this.getBooking()
  }

  getBooking() {
    this.bookingService.getBookings().subscribe({
      next: (bookings: Array<Booking>) => {
        this.bookings = bookings
      }
    })
  }

  getSearch() {
    const userID = this.authService.getDecodedToken()?.idUser

    if (userID)
      this.searchService.findAllSearchByUserId(userID).subscribe({
        next: data => {
          this.searchs = data
        }
      })
  }

  reservation(trip: Search) {

    this.remove(trip)
    this.bookingService.makeBooking({
      idTrip: trip.trip.idTrip,
      idUser: 1,
      nbPeople: 1
    }).subscribe({
      next: (value) => {
        this._snackBar.open("Le voyage a bien été réservé ! Merci ! Gros NUL !", "Fermer !")
        this.redirect(trip)
      }
    })
  }

  redirect(trip: Search) {
    const places = [
      trip.x,
      trip.y
    ].join("/")

    this.router.navigate(["map", {places, city: trip.arriveCode}])
  }

  remove(id: any): void {
    this.searchService.remove(id.id).subscribe({
      next: data => {
        this.getSearch()
        this._snackBar.open("L'élément a bien été supprimé des favoris", "Fermer")
      }
    })
  }

  savePdf(booking: Booking) {
    const doc = new jsPDF();

    doc.text('Ma reservation', 20, 20);
    doc.text(`Start Date: ${booking.trip.startDate}`, 20, 40);
    doc.text(`Departure: ${booking.trip.departure}`, 20, 60);
    doc.text(`Arrival: ${booking.trip.arrival}`, 20, 70);
    doc.text(`Price: $${booking.trip.price * booking.nbPeople}`, 20, 80);
    doc.text(`Nb person: ${booking.nbPeople}`, 20, 100);
    doc.text(`Transport: ${booking.trip.travelType.travelType}`, 20, 120);

    doc.save(`Reservation-${booking.trip.startDate}.pdf`);
  }

  removeBooking(booking: Booking) {
    this.bookingService.removeBooking(booking.trip.idTrip).subscribe({
      next: () => {
        this._snackBar.open("La réservation est bien supprimé chacaleee", "Fermer")
        this.getBooking()
      }
    })
  }

  shareTrip(search: Search) {
    this.dialog.open(ShareComponent, {
      data: search
    })
  }

  openMap(booking: Booking) {
    this.router.navigate(["map", {places: "", city: booking.trip.arrivalCode}])
  }
}
