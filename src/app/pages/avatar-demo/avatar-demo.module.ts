import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { AvatarDemoPageRoutingModule } from './avatar-demo-routing.module';
import { AvatarDemoPage } from './avatar-demo.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AvatarDemoPageRoutingModule,
    ComponentsModule,
  ],
  declarations: [AvatarDemoPage]
})
export class AvatarDemoPageModule {}
