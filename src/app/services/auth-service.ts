import { inject, Injectable, signal } from '@angular/core';
import { getAuth, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { map, Observable } from 'rxjs';
import { RegistroService } from './registro-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  //usuario: User | null = null;
  //private auth = getAuth();

  private servicioUsuario = inject(RegistroService);

  sesionIniciada = signal<boolean>(localStorage.getItem('sesion') === 'true');

  rolActual = signal<string | null>(localStorage.getItem('rol'));

  login(email: string, password: string): Observable<boolean> {
    return this.servicioUsuario.getUsuarios().pipe(
      map(usuarios => {
        const usuarioCoincide = usuarios.find(u => u.email === email && u.password === password);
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
