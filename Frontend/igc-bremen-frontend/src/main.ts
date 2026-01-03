import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

import { provideHttpClient } from '@angular/common/http';


bootstrapApplication(App, {
  providers: [
    provideHttpClient(), // add this for HttpClient
    provideRouter(routes)
  ]
});
