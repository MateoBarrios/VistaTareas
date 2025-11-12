import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { TareasService } from '../services/tareas.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private tareasService: TareasService, private router: Router) {}

  canActivate(): boolean {
    const token = this.tareasService.getToken();

    if (token) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
