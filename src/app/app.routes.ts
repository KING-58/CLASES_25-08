import { Routes } from '@angular/router';
import { ListarComponent } from './listar/listar.component';
import { AgregarComponent } from './agregar/agregar.component';

export const routes: Routes = [
  {
    path: '',
    component: ListarComponent
  },
  {
    path: 'agregar',
    component: AgregarComponent
  }
];
