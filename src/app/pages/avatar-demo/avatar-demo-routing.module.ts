import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AvatarDemoPage } from './avatar-demo.page';

const routes: Routes = [
  {
    path: '',
    component: AvatarDemoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AvatarDemoPageRoutingModule {}
