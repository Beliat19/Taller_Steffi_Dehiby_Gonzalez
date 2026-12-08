import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // necesario para [(ngModel)]

// Molde de cada registro
interface Registro {
  id: number;
  nombre: string;
  horas: number;
  area: string;
}

@Component({
  selector: 'app-herramienta',
  imports: [FormsModule],
  templateUrl: './herramienta.html',
  styleUrl: './herramienta.css',
})
export class Herramienta {
  // Campos del formulario (conectados con ngModel)
  nombre = '';
  horas: number | null = null;
  area = '';

  // Mensaje de error
  error = '';

  // Opciones del select
  opciones = ['Carpintería', 'Electricidad', 'Mecánica', 'Jardinería'];

  // Arreglo de objetos + contador para ids únicos
  herramientas: Registro[] = [];
  siguienteId = 1;

  registrar() {
    // 1. Validar el texto
    if (this.nombre.trim() === '') {
      this.error = 'El nombre de la herramienta es obligatorio.';
      return;
    }
    // 2. Validar el número
    if (this.horas === null || !Number.isInteger(this.horas) || this.horas < 0) {
      this.error = 'Las horas deben ser un número entero igual o mayor que 0.';
      return;
    }
    // 3. Validar el select
    if (this.area === '') {
      this.error = 'Debe seleccionar un área de uso.';
      return;
    }

    // 4. Todo válido: agregar al arreglo
    this.herramientas.push({
      id: this.siguienteId++,
      nombre: this.nombre.trim(),
      horas: this.horas,
      area: this.area,
    });

    // 5. Limpiar los campos y el error
    this.nombre = '';
    this.horas = null;
    this.area = '';
    this.error = '';
  }

  eliminar(id: number) {
    // Se queda con todos MENOS el del id indicado
    this.herramientas = this.herramientas.filter(x => x.id !== id);
  }

  // Contadores del resumen (se recalculan solos)
  get totalAltos() {
    return this.herramientas.filter(x => x.horas >= 50).length;
  }
  get totalBajos() {
    return this.herramientas.filter(x => x.horas < 50).length;
  }
}
