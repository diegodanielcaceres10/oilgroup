import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeEsAr from '@angular/common/locales/es-AR';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { appRoutes } from './app.routes';

registerLocaleData(localeEsAr);

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection(),
        { provide: LOCALE_ID, useValue: 'es-AR' },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideRouter(appRoutes, withInMemoryScrolling({
            scrollPositionRestoration: 'enabled',
        })),
    ],
};
