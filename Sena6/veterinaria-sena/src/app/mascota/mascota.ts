import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // necesario para [(ngModel)]

// Molde de cada registro
interface Registro {
  id: number;
  nombre: string;
  peso: number;
  especie: string;
}

@Component({
  selector: 'app-mascota',
  imports: [FormsModule],
  templateUrl: './mascota.html',
  styleUrl: './mascota.css',
})
export class Mascota {
  // Campos del formulario (conectados con ngModel)
  nombre = '';
  peso: number | null = null;
  especie = '';

  // Mensaje de error
  error = '';

  // Opciones del select
  opciones = ['Perro', 'Gato', 'Conejo', 'Otro'];

  // Arreglo de objetos + contador para ids únicos
  mascotas: Registro[] = [];
  siguienteId = 1;

  registrar() {
    // 1. Validar el texto
    if (this.nombre.trim() === '') {
      this.error = 'El nombre de la mascota es obligatorio.';
      return;
    }
    // 2. Validar el número
    if (this.peso === null || this.peso <= 0) {
      this.error = 'El peso debe ser un número mayor que 0.';
      return;
    }
    // 3. Validar el select
    if (this.especie === '') {
      this.error = 'Debe seleccionar una especie.';
      return;
    }

    // 4. Todo válido: agregar al arreglo
    this.mascotas.push({
      id: this.siguienteId++,
      nombre: this.nombre.trim(),
      peso: this.peso,
      especie: this.especie,
    });

    // 5. Limpiar los campos y el error
    this.nombre = '';
    this.peso = null;
    this.especie = '';
    this.error = '';
  }

  eliminar(id: number) {
    // Se queda con todos MENOS el del id indicado
    this.mascotas = this.mascotas.filter(x => x.id !== id);
  }

  // Contadores del resumen (se recalculan solos)
  get totalAltos() {
    return this.mascotas.filter(x => x.peso >= 10).length;
  }
  get totalBajos() {
    return this.mascotas.filter(x => x.peso < 10).length;
  }
}
