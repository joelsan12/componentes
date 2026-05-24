import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ButtonDemoPage } from './button-demo.page';

const routes: Routes = [
  {
    path: '',
    component: ButtonDemoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ButtonDemoPageRoutingModule {}
