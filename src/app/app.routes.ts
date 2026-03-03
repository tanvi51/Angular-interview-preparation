import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: 'Post',
    loadComponent: () =>
      import('../ticketing/ticketing.component')
        .then(m => m.TicketingComponent)
  },
  {
    path: 'Login',
    loadComponent: () =>
      import('../login/login.component')
        .then(m => m.LoginComponent)
  }
];
