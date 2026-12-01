import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-add-trip',
  standalone: false,
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTrip implements OnInit {

  addForm!: FormGroup;
  submitted = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  public onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.addForm.invalid) {
      return;
    }

    this.tripService.addTrip(this.addForm.value).subscribe({
      next: (data) => {
        console.log('Trip added successfully:', data);
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error adding trip:', error);
        this.errorMessage = 'Unable to save trip. Please try again.';
      }
    });
  }

  get f() {
    return this.addForm.controls;
  }
}