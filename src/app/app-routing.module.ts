import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'avatar-demo',
    loadChildren: () => import('./pages/avatar-demo/avatar-demo.module').then( m => m.AvatarDemoPageModule)
  },
  {
    path: 'button-demo',
    loadChildren: () => import('./pages/button-demo/button-demo.module').then( m => m.ButtonDemoPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
