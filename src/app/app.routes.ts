import { Routes } from '@angular/router';
import { ExperiencesPageComponent } from './features/experiences/experiences-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'experiences', pathMatch: 'full' },
  { path: 'experiences', component: ExperiencesPageComponent },
  { path: '**', redirectTo: 'experiences' }
];
