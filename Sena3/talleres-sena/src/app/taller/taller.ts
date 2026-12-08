import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // necesario para [(ngModel)]

// Molde de cada registro
interface Registro {
  id: number;
  nombre: string;
  cupos: number;
  categoria: string;
}

@Component({
  selector: 'app-taller',
  imports: [FormsModule],
  templateUrl: './taller.html',
  styleUrl: './taller.css',
})
export class Taller {
  // Campos del formulario (conectados con ngModel)
  nombre = '';
  cupos: number | null = null;
  categoria = '';

  // Mensaje de error
  error = '';

  // Opciones del select
  opciones = ['Música', 'Danza', 'Teatro', 'Pintura'];

  // Arreglo de objetos + contador para ids únicos
  talleres: Registro[] = [];
  siguienteId = 1;

  registrar() {
    // 1. Validar el texto
    if (this.nombre.trim() === '') {
      this.error = 'El nombre del taller es obligatorio.';
      return;
    }
    // 2. Validar el número
    if (this.cupos === null || !Number.isInteger(this.cupos) || this.cupos <= 0) {
      this.error = 'Los cupos deben ser un número entero mayor que 0.';
      return;
    }
    // 3. Validar el select
    if (this.categoria === '') {
      this.error = 'Debe seleccionar una categoría.';
      return;
    }

    // 4. Todo válido: agregar al arreglo
    this.talleres.push({
      id: this.siguienteId++,
      nombre: this.nombre.trim(),
      cupos: this.cupos,
      categoria: this.categoria,
    });

    // 5. Limpiar los campos y el error
    this.nombre = '';
    this.cupos = null;
    this.categoria = '';
    this.error = '';
  }

  eliminar(id: number) {
    // Se queda con todos MENOS el del id indicado
    this.talleres = this.talleres.filter(x => x.id !== id);
  }

  // Contadores del resumen (se recalculan solos)
  get totalAltos() {
    return this.talleres.filter(x => x.cupos >= 25).length;
  }
  get totalBajos() {
    return this.talleres.filter(x => x.cupos < 25).length;
  }
}
