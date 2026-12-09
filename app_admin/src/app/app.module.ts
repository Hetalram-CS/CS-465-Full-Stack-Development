import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { authInterceptor } from './services/auth.interceptor';
import { AppRoutingModule } from './app-routing.module';
import { App } from './app.component';
import { TripListing } from './trip-listing/trip-listing.component';
import { TripCard } from './trip-card/trip-card.component';
import { AddTrip } from './add-trip/add-trip.component';
import { EditTrip } from './edit-trip/edit-trip.component';

@NgModule({
  declarations: [App, TripListing, TripCard, AddTrip, EditTrip],

  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],

  bootstrap: [App],
})
export class AppModule {}
