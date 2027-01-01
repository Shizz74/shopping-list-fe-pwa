import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideLucideConfig } from '@lucide/angular';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { env } from './environments/environment';

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection(),
    // Screens load separately, the rest in the background right after the start
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
    provideServiceWorker('ngsw-worker.js', {
      enabled: env.production,
      registrationStrategy: 'registerWhenStable:30000',
    }),
    provideAnimationsAsync(),
    // Thinner lines than the default 2
    provideLucideConfig({ strokeWidth: 1.25 }),
    DatePipe,
  ],
}).catch((err) => console.error(err));
