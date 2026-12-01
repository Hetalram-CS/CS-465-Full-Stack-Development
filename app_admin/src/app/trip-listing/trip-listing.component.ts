import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-listing',
  standalone: false,
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListing implements OnInit {

  trips: Trip[] = [];

  constructor(
    private tripDataService: TripDataService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getTrips();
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