import { Component } from '@angular/core';

@Component({
  selector: 'app-avatar-demo',
  templateUrl: './avatar-demo.page.html',
  styleUrls: ['./avatar-demo.page.scss'],
  standalone: false,
})
export class AvatarDemoPage {
  users = [
    { nombre: 'Ana García', avatar: 'https://i.pravatar.cc/80?img=1' },
    { nombre: 'Carlos López', avatar: 'https://i.pravatar.cc/80?img=3' },
    { nombre: 'María Ruiz', avatar: 'https://i.pravatar.cc/80?img=5' },
  ];
}
