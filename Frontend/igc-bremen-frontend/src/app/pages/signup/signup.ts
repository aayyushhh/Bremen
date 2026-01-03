import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {

  constructor(private http: HttpClient) {}

  model: any = {
  role: 1  // default selected = Student
};


  onSubmit() {
    console.log("Submit clicked!", this.model);

    this.http.post('http://localhost:5084/user/signin', this.model)
      .subscribe({
        next: (res) => console.log("API success:", res),
        error: (err) => console.error("API error:", err)
      });
  }
}
