import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  model: any = {};
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    this.errorMessage = '';

    this.http
      .post('http://localhost:5084/api/auth/login', this.model)
      .subscribe({
        next: (res: any) => {
          console.log('Login success:', res);

          // Save user (e.g., localStorage)
          localStorage.setItem('currentUser', JSON.stringify(res));

          // Redirect to user dashboard
          this.router.navigate(['/']); // adjust route as needed
        },
        error: (err) => {
          console.error('Login failed', err);
          this.errorMessage =
            err.status === 401
              ? 'Invalid email or password'
              : 'Login error, try again';
        }
      });
  }
}
