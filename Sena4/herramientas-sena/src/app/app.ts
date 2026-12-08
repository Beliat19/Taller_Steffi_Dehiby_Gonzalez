import { Component } from '@angular/core';
import { Herramienta } from './herramienta/herramienta';

@Component({
  selector: 'app-root',
  imports: [Herramienta],      // importar el componente para poder usarlo
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
