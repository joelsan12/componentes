import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { ButtonDemoPageRoutingModule } from './button-demo-routing.module';
import { ButtonDemoPage } from './button-demo.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ButtonDemoPageRoutingModule,
    ComponentsModule,
  ],
  declarations: [ButtonDemoPage]
})
export class ButtonDemoPageModule {}
