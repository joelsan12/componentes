import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController } from '@ionic/angular';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class HeaderComponent implements OnInit {

  /** Título que se muestra en el toolbar */
  @Input() title: string = 'Regresar';

  /** Color del toolbar (primary, secondary, dark, etc.) */
  @Input() color: string = 'primary';

  /** Ruta personalizada para regresar (opcional) */
  @Input() backRoute: string | null = null;

  /** Mostrar slot de botones al final (derecha) */
  @Input() showEndSlot: boolean = false;

  constructor(private navCtrl: NavController) {}

  ngOnInit() {}

  goBack() {
    if (this.backRoute) {
      this.navCtrl.navigateBack(this.backRoute);
    } else {
      this.navCtrl.back();
    }
  }
}
