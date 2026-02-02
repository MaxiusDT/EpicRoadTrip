import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import AuthComponent from './components/auth/auth.component';
import SignupComponent from './components/signup/signup.component';
import {HomeComponent} from "./components/home/home.component";
import {MapComponent} from "./components/map/map.component";
import {BookingComponent} from "./components/booking/booking.component";
import {BookingDetailComponent} from "./components/booking-detail/booking-detail.component";

const routes: Routes = [
  { path: 'login', component: AuthComponent, title: 'Login Page' },
  {path: 'logout', component: AuthComponent, data: {logout: true}, title: 'Login Page'},
  { path: 'signup', component: SignupComponent, title: 'Sign Page' },
  { path: 'map', component: MapComponent, title: 'Map' },
  { path: 'bookings', component: BookingComponent, title: 'Mes réservations' },
  { path: 'bookings/:id', component: BookingDetailComponent, title: 'Ma réservation' },
  { path: '', component: HomeComponent, title: 'Planificateur de voyage' },
  { path: '**', redirectTo: '' }
];

@NgModule({ 
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
