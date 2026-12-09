import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthenticationService } from './services/authentication.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private readonly auth = inject(AuthenticationService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  errorMessage = '';
  submitting = false;

  signIn(): void {
    if (this.submitting || !this.email.trim() || !this.password) {
      return;
    }

    this.errorMessage = '';
    this.submitting = true;

    this.auth.login(this.email.trim(), this.password)
      .pipe(finalize(() => { this.submitting = false; }))
      .subscribe({
        next: () => {
          this.password = '';
          void this.router.navigate(['/']);
        },
        error: (error) => {
          this.errorMessage = error.status === 401
            ? 'Invalid email or password.'
            : 'Unable to sign in. Please try again.';
        }
      });
  }
}