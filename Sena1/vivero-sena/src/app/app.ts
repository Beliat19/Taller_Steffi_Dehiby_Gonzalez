import { Component } from '@angular/core';
import { Vivero } from './vivero/vivero';

@Component({
  selector: 'app-root',
  imports: [Vivero],      // importar el componente para poder usarlo
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
