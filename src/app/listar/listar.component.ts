import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listar',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatTableModule
  ],
  templateUrl: './listar.component.html',
  styleUrls: ['./listar.component.css']
})
export class ListarComponent {
  formulario: FormGroup;
  columnas: string[] = ['id', 'nombre', 'acciones'];
  datos: any[] = [];

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      id: [''],
      nombre: [''],
      tipo: [''],
      descripcion: [''],
      activo: [false]
    });
  }

  guardar() {
    if (this.formulario.valid) {
      this.datos.push(this.formulario.value);
      this.formulario.reset();
    }
  }

  cerrar() {
    this.formulario.reset();
  }
}
