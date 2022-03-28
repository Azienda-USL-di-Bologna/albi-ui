import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

const routes: Routes = [
  // { path: ':azienda/:tipo/:specifica/:ambiente', component: ContainerComponent },
  { path: '**', component: AppComponent}
];


/**Per il momento le rotte non ci servono  */
 @NgModule({
  //imports: [RouterModule.forRoot(routes, { useHash: true, relativeLinkResolution: 'legacy' })],
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule]
 })
export class AppRoutingModule { }
