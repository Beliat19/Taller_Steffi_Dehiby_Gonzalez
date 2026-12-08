import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // necesario para [(ngModel)]

// Molde de cada registro
interface Registro {
  id: number;
  nombre: string;
  distancia: number;
  turno: string;
}

@Component({
  selector: 'app-ruta',
  imports: [FormsModule],
  templateUrl: './ruta.html',
  styleUrl: './ruta.css',
})
export class Ruta {
  // Campos del formulario (conectados con ngModel)
  nombre = '';
  distancia: number | null = null;
  turno = '';

  // Mensaje de error
  error = '';

  // Opciones del select
  opciones = ['Mañana', 'Mediodía', 'Tarde', 'Noche'];

  // Arreglo de objetos + contador para ids únicos
  rutas: Registro[] = [];
  siguienteId = 1;

  registrar() {
    // 1. Validar el texto
    if (this.nombre.trim() === '') {
      this.error = 'El nombre de la ruta es obligatorio.';
      return;
    }
    // 2. Validar el número
    if (this.distancia === null || this.distancia <= 0) {
      this.error = 'La distancia debe ser un número mayor que 0.';
      return;
    }
    // 3. Validar el select
    if (this.turno === '') {
      this.error = 'Debe seleccionar un turno.';
      return;
    }

    // 4. Todo válido: agregar al arreglo
    this.rutas.push({
      id: this.siguienteId++,
      nombre: this.nombre.trim(),
      distancia: this.distancia,
      turno: this.turno,
    });

    // 5. Limpiar los campos y el error
    this.nombre = '';
    this.distancia = null;
    this.turno = '';
    this.error = '';
  }

  eliminar(id: number) {
    // Se queda con todos MENOS el del id indicado
    this.rutas = this.rutas.filter(x => x.id !== id);
  }

  // Contadores del resumen (se recalculan solos)
  get totalAltos() {
    return this.rutas.filter(x => x.distancia >= 20).length;
  }
  get totalBajos() {
    return this.rutas.filter(x => x.distancia < 20).length;
  }
}
