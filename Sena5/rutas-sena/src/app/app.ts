import { Component } from '@angular/core';
import { Ruta } from './ruta/ruta';

@Component({
  selector: 'app-root',
  imports: [Ruta],      // importar el componente para poder usarlo
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
