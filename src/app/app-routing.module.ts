import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ContainerComponent } from './container/container.component';

// const routes: Routes = [
//   // { path: ':azienda/:tipo/:specifica/:ambiente', component: ContainerComponent },
//   { path: 'tab/:azienda/:tipo/:specifica', component: ContainerComponent },
//   { path: 'tab/:azienda/:tipo', component: ContainerComponent },
// ];


/**Per il momento le rotte non ci servono  */
 @NgModule(
//   imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
//   exports: [RouterModule]
 )
export class AppRoutingModule { }
