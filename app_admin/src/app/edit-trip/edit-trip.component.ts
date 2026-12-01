import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: false,
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTrip implements OnInit {

  editForm!: FormGroup;
  submitted = false;
  errorMessage = '';
  tripCode = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tripService: TripDataService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.editForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripCode =
      this.route.snapshot.paramMap.get('tripCode') || '';

    if (this.tripCode) {
      this.loadTrip();
    }
  }

  private loadTrip(): void {

    this.tripService.getTrip(this.tripCode).subscribe({
      next: (trip: Trip) => {

        this.editForm.patchValue({
          code: trip.code,
          name: trip.name,
          length: trip.length,
          start: trip.start ? trip.start.substring(0, 10) : '',
          resort: trip.resort,
          perPerson: trip.perPerson,
          image: trip.image,
          description: trip.description
        });

        console.log('Trip loaded for editing:', trip);

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error loading trip:', error);
        this.errorMessage = 'Unable to load trip.';
        this.cdr.detectChanges();
      }
    });
  }

  public onSubmit(): void {

    this.submitted = true;
    this.errorMessage = '';

    if (this.editForm.invalid) {
      return;
    }

    this.tripService.updateTrip(
      this.tripCode,
      this.editForm.value
    ).subscribe({

      next: (data) => {
        console.log('Trip updated successfully:', data);
        this.router.navigate(['/']);
      },

      error: (error) => {
        console.error('Error updating trip:', error);
        this.errorMessage = 'Unable to update trip.';
        this.cdr.detectChanges();
      }
    });
  }

  get f() {
    return this.editForm.controls;
  }
}