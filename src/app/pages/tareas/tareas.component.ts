import { Component, OnInit } from '@angular/core';
import { TareasService } from '../../services/tareas.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { DropdownModule } from 'primeng/dropdown';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [CommonModule, FormsModule, DropdownModule, TableModule, ButtonModule, InputTextModule],
  templateUrl: './tareas.component.html',
  styleUrls: ['./tareas.component.css']
})
export class TareasComponent implements OnInit {

  tareas: any[] = [];
  tareasOriginal: any[] = [];
  tareaNueva = { titulo: '', descripcion: '', completada: false };
  filtroEstado: string = 'Todos';

  // Totales para el dashboard
  totalTareas = 0;
  totalPendientes = 0;
  totalCompletadas = 0;

  estados = [
    { label: 'Todos', value: 'Todos' },
    { label: 'Pendiente', value: 'Pendiente' },
    { label: 'Completada', value: 'Completada' }
  ];

  constructor(private tareasService: TareasService, private router: Router) {}

  ngOnInit() {
    this.obtenerTareas();
  }

  obtenerTareas() {
    this.tareasService.getTareas().subscribe({
      next: (res) => {
        const datos = res?.datos || res || [];

        this.tareasOriginal = datos.map((t: any) => ({
          ...t,
          estado: t.completada ? 'Completada' : 'Pendiente'
        }));

        this.actualizarDashboard();
        this.aplicarFiltro();
      },
      error: () => Swal.fire('Error', 'No se pudieron cargar las tareas', 'error')
    });
  }

  aplicarFiltro() {
    if (this.filtroEstado === 'Todos' || !this.filtroEstado) {
      this.tareas = [...this.tareasOriginal];
    } else {
      this.tareas = this.tareasOriginal.filter(t => t.estado === this.filtroEstado);
    }
  }

  actualizarDashboard() {
    this.totalTareas = this.tareasOriginal.length;
    this.totalCompletadas = this.tareasOriginal.filter(t => t.estado === 'Completada').length;
    this.totalPendientes = this.tareasOriginal.filter(t => t.estado === 'Pendiente').length;
  }

  crearTarea() {
    if (!this.tareaNueva.titulo.trim()) {
      Swal.fire('Atención', 'El título es obligatorio', 'warning');
      return;
    }

    this.tareasService.crearTarea(this.tareaNueva).subscribe({
      next: () => {
        Swal.fire('Éxito', 'Tarea creada correctamente', 'success');
        this.tareaNueva = { titulo: '', descripcion: '', completada: false };
        this.obtenerTareas();
      },
      error: () => Swal.fire('Error', 'No se pudo crear la tarea', 'error')
    });
  }

  actualizarTarea(tarea: any) {
    // Convertimos el estado de texto a booleano antes de enviar
    const data = { 
      ...tarea, 
      completada: tarea.estado === 'Completada' 
    };

    this.tareasService.actualizarTarea(tarea.id, data).subscribe({
      next: () => {
        Swal.fire('Actualizada', 'Tarea modificada correctamente', 'success');
        this.obtenerTareas();
      },
      error: () => Swal.fire('Error', 'No se pudo actualizar la tarea', 'error')
    });
  }

  cambiarEstado(tarea: any) {
    tarea.estado = tarea.estado === 'Pendiente' ? 'Completada' : 'Pendiente';
    this.actualizarTarea(tarea);
  }

  eliminarTarea(id: number) {
    Swal.fire({
      title: '¿Eliminar tarea?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
    }).then((r) => {
      if (r.isConfirmed) {
        this.tareasService.eliminarTarea(id).subscribe({
          next: () => {
            Swal.fire('Eliminada', 'Tarea eliminada correctamente', 'success');
            this.obtenerTareas();
          },
          error: () => Swal.fire('Error', 'No se pudo eliminar la tarea', 'error')
        });
      }
    });
  }

  logout() {
    localStorage.removeItem('jwt_token');
    Swal.fire('Sesión cerrada', 'Vuelve pronto', 'info').then(() => {
      this.router.navigate(['/login']);
    });
  }
}
