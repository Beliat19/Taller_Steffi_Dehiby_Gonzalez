import { Component } from '@angular/core';
import { Mascota } from './mascota/mascota';

@Component({
  selector: 'app-root',
  imports: [Mascota],      // importar el componente para poder usarlo
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
