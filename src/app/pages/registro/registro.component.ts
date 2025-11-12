import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { TareasService } from '../../services/tareas.service';

interface RegistroResponse {
  exito: boolean;
  mensaje: string;
}

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, PasswordModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  form: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private tareasService: TareasService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contrasena: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  registrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    const { nombre, email, contrasena } = this.form.value;

    this.tareasService.registrar(nombre, email, contrasena).subscribe({
      next: (res: RegistroResponse) => {
        this.loading = false;

        if (res.exito) {
          Swal.fire({
            icon: 'success',
            title: '¡Registro exitoso!',
            text: res.mensaje,
            confirmButtonText: 'Ir al inicio de sesión'
          }).then(() => {
            this.router.navigate(['/login']);
          });

          this.form.reset();
        } else {
          Swal.fire('Error', res.mensaje, 'error');
        }
      },
      error: (err: any) => {
        this.loading = false;
        Swal.fire('Error', err.error?.mensaje || 'Ocurrió un error al registrar.', 'error');
      }
    });
  }

  get f(): any {
    return this.form.controls;
  }

}
