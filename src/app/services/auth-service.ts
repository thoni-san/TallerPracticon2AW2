import { inject, Injectable, signal } from '@angular/core';
import { getAuth, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { map, Observable } from 'rxjs';
import { RegistroService } from './registro-service';
import { HttpClient } from '@angular/common/http';
import { Registro } from '../models/registro';

@Injectable({
  providedIn: 'root',
})
export class AuthService {


  private servicioUsuario = inject(RegistroService);

  sesionIniciada = signal<boolean>(localStorage.getItem('sesion') === 'true');

  rolActual = signal<string | null>(localStorage.getItem('rol'));

  private http = inject(HttpClient);
  private API_LOGIN = 'http://localhost:8080/login';

  login(email: string, contrasenia: string): Observable<boolean> {

    return this.http.post<Registro | null>(this.API_LOGIN, {email, password:contrasenia}).pipe(

      map(usuarioCoincide => {

        if(usuarioCoincide){
          localStorage.setItem('sesion','true');

          localStorage.setItem('user', JSON.stringify(usuarioCoincide));

          localStorage.setItem('rol',usuarioCoincide.rol);

          this.rolActual.set(usuarioCoincide.rol);

          this.sesionIniciada.set(true);

          return true;
        }
        return false;
      })
    )
  }

  logout() {
    localStorage.removeItem('sesion');
    localStorage.removeItem('user');
    localStorage.removeItem('rol');
    this.sesionIniciada.set(false);
    this.rolActual.set(null);
  }
}
