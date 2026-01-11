import { Component, Inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { LanguageService } from '../../core/services/language';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  constructor(
    public langService: LanguageService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: any  // detect platform
  ) {}

  // Safe check for localStorage
  isLoggedIn(): boolean {
    return isPlatformBrowser(this.platformId) && !!localStorage.getItem('currentUser');
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('currentUser');
    }
    this.router.navigate(['/login']);
  }

  switchLang(lang: 'en' | 'de') {
    this.langService.setLanguage(lang);
  }
}
