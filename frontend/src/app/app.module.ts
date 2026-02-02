import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { AppRoutingModule } from './app-routing.module';
import {
  HTTP_INTERCEPTORS,
  HttpClientModule,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import { baseUrl } from './providers/http/http.interceptor';
import { AuthInterceptor } from './providers/http/auth.interceptor';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { FooterComponent } from './components/footer/footer.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    NavbarComponent,
    LeafletModule,
    FooterComponent,
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    provideAnimationsAsync(),
    // provideHttpClient(withInterceptors([baseUrl])),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
