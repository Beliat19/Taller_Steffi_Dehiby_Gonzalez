import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // necesario para [(ngModel)]

// Molde de cada registro
interface Registro {
  id: number;
  responsable: string;
  peso: number;
  material: string;
}

@Component({
  selector: 'app-reciclaje',
  imports: [FormsModule],
  templateUrl: './reciclaje.html',
  styleUrl: './reciclaje.css',
})
export class Reciclaje {
  // Campos del formulario (conectados con ngModel)
  responsable = '';
  peso: number | null = null;
  material = '';

  // Mensaje de error
  error = '';

  // Opciones del select
  opciones = ['Papel', 'Plástico', 'Cartón', 'Metal'];

  // Arreglo de objetos + contador para ids únicos
  entregas: Registro[] = [];
  siguienteId = 1;

  registrar() {
    // 1. Validar el texto
    if (this.responsable.trim() === '') {
      this.error = 'El nombre del responsable es obligatorio.';
      return;
    }
    // 2. Validar el número
    if (this.peso === null || this.peso <= 0) {
      this.error = 'El peso debe ser un número mayor que 0.';
      return;
    }
    // 3. Validar el select
    if (this.material === '') {
      this.error = 'Debe seleccionar un tipo de material.';
      return;
    }

    // 4. Todo válido: agregar al arreglo
    this.entregas.push({
      id: this.siguienteId++,
      responsable: this.responsable.trim(),
      peso: this.peso,
      material: this.material,
    });

    // 5. Limpiar los campos y el error
    this.responsable = '';
    this.peso = null;
    this.material = '';
    this.error = '';
  }

  eliminar(id: number) {
    // Se queda con todos MENOS el del id indicado
    this.entregas = this.entregas.filter(x => x.id !== id);
  }

  // Contadores del resumen (se recalculan solos)
  get totalAltos() {
    return this.entregas.filter(x => x.peso >= 5).length;
  }
  get totalBajos() {
    return this.entregas.filter(x => x.peso < 5).length;
  }
}
