import { Routes } from '@angular/router';
import { Amigurumi } from './pages/amigurumi/amigurumi';
import { Maschen } from './pages/maschen/maschen';
import { Kleidung } from './pages/kleidung/kleidung';

export const routes: Routes = [
  { path: '', component: Maschen },
  { path: 'amigurumi', component: Amigurumi },
  { path: 'maschen', component: Maschen },
  { path: 'kleidung', component: Kleidung }
];