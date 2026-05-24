import { Component } from '@angular/core';

@Component({
  selector: 'app-button-demo',
  templateUrl: './button-demo.page.html',
  styleUrls: ['./button-demo.page.scss'],
  standalone: false,
})
export class ButtonDemoPage {
  menuItems = [
    { label: 'Inicio', icono: 'home-outline' },
    { label: 'Perfil', icono: 'person-outline' },
    { label: 'Configuración', icono: 'settings-outline' },
    { label: 'Cerrar Sesión', icono: 'log-out-outline' },
  ];
}
