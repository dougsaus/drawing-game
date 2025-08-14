import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    loadChildren: () => import('./drawing/drawing-module').then(m => m.DrawingModule)
  },
  { path: '**', redirectTo: '' }
];
