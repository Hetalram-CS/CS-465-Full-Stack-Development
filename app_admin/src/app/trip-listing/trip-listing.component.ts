import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication.service';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-listing',
  standalone: false,
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListing implements OnInit {

  protected readonly auth = inject(AuthenticationService);
  protected deleteError = '';
  protected deletingTripCode: string | null = null;
  trips: Trip[] = [];

  constructor(
    private tripDataService: TripDataService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  protected deleteTrip(trip: Trip): void {
    if (this.deletingTripCode || !window.confirm('Delete trip "' + trip.name + '"?')) {
      return;
    }

    this.deleteError = '';
    this.deletingTripCode = trip.code;
    this.tripDataService.deleteTrip(trip.code).subscribe({
      next: () => {
        this.trips = this.trips.filter(item => item.code !== trip.code);
        this.deletingTripCode = null;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.deleteError = error.status === 401
          ? 'Sign in again to delete this trip.'
          : 'Could not delete the trip. Please try again.';
        this.deletingTripCode = null;
        this.cdr.markForCheck();
      }
    });
  }

  private getTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (data: Trip[]) => {
        this.trips = data;

        console.log('Trips loaded successfully:', data);

        // Refresh the Angular view after API data arrives
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading trips:', error);
      }
    });
  }
}