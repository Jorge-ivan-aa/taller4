import { Routes } from '@angular/router';
import { Taller4 } from './componentes/taller4/taller4';

export const routes: Routes = [
      { path: 'taller4', component: Taller4 },
  { path: '', redirectTo: '/taller4', pathMatch: 'full' },
  { path: '**', redirectTo: '/taller4' }
];