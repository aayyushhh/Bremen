import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  constructor(public langService: LanguageService) {}

  switchLang(lang: 'en' | 'de') {
    this.langService.setLanguage(lang);
  }
}
