import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // necesario para [(ngModel)]

// Molde de cada registro
interface Registro {
  id: number;
  nombre: string;
  altura: number;
  tipo: string;
}

@Component({
  selector: 'app-vivero',
  imports: [FormsModule],
  templateUrl: './vivero.html',
  styleUrl: './vivero.css',
})
export class Vivero {
  // Campos del formulario (conectados con ngModel)
  nombre = '';
  altura: number | null = null;
  tipo = '';

  // Mensaje de error
  error = '';

  // Opciones del select
  opciones = ['Ornamental', 'Medicinal', 'Frutal', 'Aromática'];

  // Arreglo de objetos + contador para ids únicos
  plantas: Registro[] = [];
  siguienteId = 1;

  registrar() {
    // 1. Validar el texto
    if (this.nombre.trim() === '') {
      this.error = 'El nombre de la planta es obligatorio.';
      return;
    }
    // 2. Validar el número
    if (this.altura === null || !Number.isInteger(this.altura) || this.altura <= 0) {
      this.error = 'La altura debe ser un número entero mayor que 0.';
      return;
    }
    // 3. Validar el select
    if (this.tipo === '') {
      this.error = 'Debe seleccionar un tipo de planta.';
      return;
    }

    // 4. Todo válido: agregar al arreglo
    this.plantas.push({
      id: this.siguienteId++,
      nombre: this.nombre.trim(),
      altura: this.altura,
      tipo: this.tipo,
    });

    // 5. Limpiar los campos y el error
    this.nombre = '';
    this.altura = null;
    this.tipo = '';
    this.error = '';
  }

  eliminar(id: number) {
    // Se queda con todos MENOS el del id indicado
    this.plantas = this.plantas.filter(x => x.id !== id);
  }

  // Contadores del resumen (se recalculan solos)
  get totalAltos() {
    return this.plantas.filter(x => x.altura >= 30).length;
  }
  get totalBajos() {
    return this.plantas.filter(x => x.altura < 30).length;
  }
}
