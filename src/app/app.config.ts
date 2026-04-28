import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { authInterceptor } from './core/auth-interceptor';
// import { authInterceptor } from './core/auth-interceptor';
export const appConfig = {
  providers: [
    provideRouter(routes)
  ]
};