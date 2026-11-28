import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';

import { routes } from './app.routes';
import { counterFeature } from './store/counter/counter.reducer';
import { todoFeature } from './store/todo/todo.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore({
      [counterFeature.name]: counterFeature.reducer,
      [todoFeature.name]: todoFeature.reducer,
    }),
  ],
};
