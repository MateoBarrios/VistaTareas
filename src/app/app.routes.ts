import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { TareasComponent } from './pages/tareas/tareas.component';
import { AuthGuard } from './guards/auth.guard';
import { RegistroComponent } from './pages/registro/registro.component';

export const routes: Routes = [

  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'tareas', component: TareasComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
