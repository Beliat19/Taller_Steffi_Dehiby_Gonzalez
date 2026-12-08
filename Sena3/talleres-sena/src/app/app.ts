import { Component } from '@angular/core';
import { Taller } from './taller/taller';

@Component({
  selector: 'app-root',
  imports: [Taller],      // importar el componente para poder usarlo
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
