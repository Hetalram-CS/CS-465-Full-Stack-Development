import { inject, NgModule } from '@angular/core';
import { CanActivateFn, Router, RouterModule, Routes } from '@angular/router';

import { TripListing } from './trip-listing/trip-listing.component';
import { AddTrip } from './add-trip/add-trip.component';
import { EditTrip } from './edit-trip/edit-trip.component';
import { LoginComponent } from './login.component';

import { AuthenticationService } from './services/authentication.service';

const requireLogin: CanActivateFn = () =>
  inject(AuthenticationService).isLoggedIn() || inject(Router).createUrlTree(['/login']);

const routes: Routes = [
  { path: '', component: TripListing },
  { path: 'login', component: LoginComponent },
  { path: 'add-trip', component: AddTrip, canActivate: [requireLogin] },
  { path: 'edit-trip/:tripCode', component: EditTrip, canActivate: [requireLogin] },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}