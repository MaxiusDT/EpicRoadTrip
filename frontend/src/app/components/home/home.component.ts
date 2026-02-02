import {Component, OnInit} from '@angular/core';
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatButton} from "@angular/material/button";
import {MatAutocomplete, MatAutocompleteTrigger, MatOption} from "@angular/material/autocomplete";
import {map, Observable, startWith} from "rxjs";
import {City} from "../../interfaces/City";
import {AsyncPipe, DatePipe, NgForOf, NgIf, NgOptimizedImage} from "@angular/common";
import * as AllCity from '../../../assets/data/france.json';
import {Router} from "@angular/router";
import {MatStep, MatStepLabel, MatStepper, MatStepperNext, MatStepperPrevious} from "@angular/material/stepper";
import {Trip} from "../../entities/trip.entity";
import {BookingService} from "../../services/booking.service";
import {TravelTypeEnum} from "../../interfaces/TravelType.enum";
import {MatSelect} from "@angular/material/select";
import {FilterTripPipe} from "../../pipes/filter-trip.pipe";
import {SearchService} from "../../services/search.service";
import {Search} from "../../interfaces/Search";
import {MatSnackBar} from "@angular/material/snack-bar";
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    FormsModule,
    MatButton,
    MatAutocomplete,
    MatOption,
    AsyncPipe,
    MatAutocompleteTrigger,
    NgForOf,
    MatStepper,
    MatStep,
    MatStepLabel,
    MatStepperNext,
    MatStepperPrevious,
    DatePipe,
    NgOptimizedImage,
    NgIf,
    MatSelect,
    FilterTripPipe
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  filter: FormGroup = new FormGroup<any>({
    prix: new FormControl('', []),
    travelType: new FormControl('', [])
  })

  controlCity: FormGroup = new FormGroup({
    depart: new FormControl(  {
      "Code_commune_INSEE": 31555,
      "Nom_commune": "TOULOUSE",
      "Code_postal": 31000,
      "Libelle_acheminement": "TOULOUSE",
      "Ligne_5": "",
      "coordonnees_gps": "43.5959709582, 1.43229378001"
    }, [Validators.required]),
    arrive: new FormControl({
      "Code_commune_INSEE": 75101,
      "Nom_commune": "PARIS",
      "Code_postal": 75001,
      "Libelle_acheminement": "PARIS",
      "Ligne_5": "",
      "coordonnees_gps": "48.862834158, 2.33616696102"
    }, [Validators.required]),
  });
  controlDate: FormGroup = new FormGroup({
    start: new FormControl(new Date("2024/04/23"), [Validators.required]),
  });
  trips: Array<Trip> = []

  options: any = AllCity;

  filteredOptionsDepart: Observable<City[]> | undefined;
  filteredOptionsArrive: Observable<City[]> | undefined;
  controlReservation: FormGroup = new FormGroup({
    nb: new FormControl(1, [Validators.required])
  });

  constructor(
    private router: Router,
    private bookingService: BookingService,
    private searchService: SearchService,
    private _snackBar: MatSnackBar,
    private authService: AuthService
  ) {
  }

  ngOnInit(): void {

    this.options = this.options[`default`]

    this.filteredOptionsDepart = this.controlCity.controls["depart"].valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || '')),
    );

    this.filteredOptionsArrive = this.controlCity.controls["arrive"].valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || '')),
    );
  }

  public redirect() {

    const places = [
      this.controlCity.value.depart.coordonnees_gps,
      this.controlCity.value.arrive.coordonnees_gps
    ].join("/")

    this.router.navigate(["map", {places, city: this.controlCity.value.arrive.Code_postal}])
  }

  private _filter(value: any): City[] {

    const filterValue = value && value.Nom_commune ? value.Nom_commune.toLowerCase() : value.toLowerCase();

    return this.options.filter((option: City) => option.Nom_commune.toLowerCase().includes(filterValue)).slice(0, 20);
  }

  render(city: City) {
    return city ? city.Code_postal + " - " + city.Nom_commune : "";
  }

  getTrips() {
    if (this.controlCity.valid && this.controlDate.valid) {

      this.bookingService.getTrips(
        this.controlCity.value.depart.Nom_commune,
        this.controlCity.value.arrive.Nom_commune,
        this.controlDate.value.start,
      ).subscribe({
        next: (value: Array<Trip>) => {
          this.trips = value
        },
        error: (err: any) => {
          console.error(err)
        }
      })
    }
  }

  reservation(trip: Trip) {

    this.bookingService.makeBooking({
      idTrip: trip.idTrip,
      idUser: 1,
      nbPeople: +this.controlReservation.value['nb']
    }).subscribe({
      next: (value) => {
        this._snackBar.open("Le voyage a bien été réservé ! Merci ! Gros NUL !", "Fermer !")
        this.redirect()
      }
    })
  }

  getOption(): any {
    return Object.values(TravelTypeEnum).filter((v) => isNaN(Number(v)))
  }

  saveSearch(trip: Trip) {

    const token = this.authService.getDecodedToken()

    if (token) {
      const search = {
        trip: trip.idTrip,
        depart: this.controlCity.value["depart"],
        arrive: this.controlCity.value["arrive"],
        dateDebut: this.controlDate.value["start"],
        x: this.controlCity.value.depart.coordonnees_gps,
        y: this.controlCity.value.arrive.coordonnees_gps,
        arriveCode: this.controlCity.value.arrive.Code_postal,
        userId: token.idUser,
      }

      this.searchService.saveSearch(search).subscribe({
        next: (value: Search) => {
          this._snackBar.open("L'élément a bien été enregister dans les favoris", "Fermer")
        },
        error: err => console.log(err)
      })
    } else {
      this._snackBar.open("User must be logged", "Fermer")
    }

  }
}
