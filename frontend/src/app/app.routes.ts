import { Routes } from '@angular/router';

import { LandingPage } from './components/landing-page/landing-page';
import { EmployeeList } from './components/employee-list/employee-list';

export const routes: Routes = [

  {
    path: '',
    component: LandingPage
  },

  {
    path: 'dashboard',
    component: EmployeeList
  },

  {
    path: '**',
    redirectTo: ''
  }

];