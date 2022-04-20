import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';

const routes: Routes = [
  { path: '', component: AppComponent},
];


/**Per il momento le rotte non ci servono  */
 @NgModule({
  //imports: [RouterModule.forRoot(routes, { useHash: true, relativeLinkResolution: 'legacy' })],
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy',  initialNavigation: 'disabled' })],
  exports: [RouterModule]
 })
export class AppRoutingModule { }
