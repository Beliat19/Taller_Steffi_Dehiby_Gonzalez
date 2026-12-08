import { Component } from '@angular/core';
import { Reciclaje } from './reciclaje/reciclaje';

@Component({
  selector: 'app-root',
  imports: [Reciclaje],      // importar el componente para poder usarlo
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
