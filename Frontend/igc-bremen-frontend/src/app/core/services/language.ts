import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  currentLang: 'en' | 'de' = 'en';

  constructor() {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem('lang') as 'en' | 'de';
      this.currentLang = saved || 'en';
    }
  }

  setLanguage(lang: 'en' | 'de') {
    this.currentLang = lang;
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('lang', lang);
    }
  }
}
