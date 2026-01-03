import { Component } from '@angular/core';
import { LanguageService } from '../../core/services/language';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  text: any = {};

  constructor(public langService: LanguageService) {
    this.updateText();
  }

  switchLang(lang: 'en' | 'de') {
    this.langService.setLanguage(lang);
    this.updateText();
  }

  updateText() {
    if (this.langService.currentLang === 'en') {
      this.text = {
        title: "Welcome to IGC Bremen Connect",
        subtitle: "Connect with verified alumni for studies, jobs & settlement support.",
        login: "Login",
        signup: "Sign Up",
        f1: "Verified Alumni Support",
        f2: "Internship & Job Guidance",
        f3: "Settlement Help"
      };
    } else {
      this.text = {
        title: "Willkommen bei IGC Bremen Connect",
        subtitle: "Verbinden Sie sich mit verifizierten Alumni für Studium, Jobs und das Leben in Deutschland.",
        login: "Anmelden",
        signup: "Registrieren",
        f1: "Verifizierte Alumni Unterstützung",
        f2: "Praktika- & Jobhilfe",
        f3: "Hilfe bei der Eingewöhnung"
      };
    }
  }

  mentors = [
  {
    name: 'Alice Müller',
    role: 'Software Engineer @ XYZ',
    img: 'assets/mentors/alice.jpg'
  },
  {
    name: 'Jonas Schmidt',
    role: 'Product Manager @ ABC',
    img: 'assets/mentors/jonas.jpg'
  },
  {
    name: 'Sara Becker',
    role: 'UX Designer @ QWE',
    img: 'assets/mentors/sara.jpg'
  }
];

currentMentor = 0;

nextSlide() {
  this.currentMentor =
    (this.currentMentor + 1) % this.mentors.length;
}

prevSlide() {
  this.currentMentor =
    (this.currentMentor - 1 + this.mentors.length) % this.mentors.length;
}

}
