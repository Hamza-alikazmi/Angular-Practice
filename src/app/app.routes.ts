import { Routes } from '@angular/router';
import { GetApi } from './get-api/get-api';
import { Home } from './home/home';
import { EmployeeCrud } from './employee-crud/employee-crud';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'get-api',
    component: GetApi,
  },
  {
    path: 'employee-crud',
    component: EmployeeCrud,
  },
];
