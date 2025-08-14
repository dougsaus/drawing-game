import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DrawingGameComponent } from './drawing-game/drawing-game';

const routes: Routes = [
  { path: '', component: DrawingGameComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DrawingRoutingModule { }
