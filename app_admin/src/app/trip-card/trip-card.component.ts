import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-trip-card',
  standalone: false,
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCard {

  @Input() trip: any;

}