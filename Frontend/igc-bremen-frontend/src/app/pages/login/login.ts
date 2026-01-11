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

// inside LoginComponent
onSubmit() {
  this.errorMessage = '';

  this.http
    .post<any>('http://localhost:5084/api/auth/login', this.model)
    .subscribe({
      next: (res) => {
        console.log('Login success:', res);

        // Save user in localStorage or service
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.setItem('currentUser', JSON.stringify(res));
        }

        // Redirect based on role
        if (res.role === 1) {
          this.router.navigate(['/student-dashboard']);
        } else if (res.role === 0) {
          this.router.navigate(['/alumni-dashboard']);
        } else {
          this.router.navigate(['/admin-dashboard']);
        }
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
