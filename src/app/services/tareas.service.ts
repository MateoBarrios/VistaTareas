import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TareasService {
  private baseUrl = 'http://localhost:5174/api';
  private tokenKey = 'jwt_token';

  constructor(private http: HttpClient) { }

  login(email: string, contrasena: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/Login/iniciar-sesion`, { email, contrasena });
  }

  registrar(nombre: string, email: string, contrasena: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/Login/registrar`, { nombre, email, contrasena });
  }

  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

   getTareas(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Tareas`, { headers: this.getHeaders() });
  }

  crearTarea(tarea: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/Tareas`, tarea, { headers: this.getHeaders() });
  }

  actualizarTarea(id: number, tarea: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/Tareas/${id}`, tarea, { headers: this.getHeaders() });
  }

  eliminarTarea(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/Tareas/${id}`, { headers: this.getHeaders() });
  }
}
