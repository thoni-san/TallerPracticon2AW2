import { HttpClient } from '@angular/common/http';
import { inject, Injectable, resolveForwardRef } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Registro } from '../models/registro';

@Injectable({
  providedIn: 'root',
})
export class RegistroService {

  private http = inject(HttpClient);

  private API_USUARIOS = 'http://localhost:8080/usuarios';

  getUsuarios():Observable<Registro[]>{
    return this.http.get<Registro[]>(this.API_USUARIOS);
  }

  postUsuarios(usuario: Registro): Observable<Registro> {
    return this.http.post<Registro>(`${this.API_USUARIOS}/registrarUsuario`, usuario);
  }

  putUsuario(id:number, usuario:Registro):Observable<Registro>{
    return this.http.put<Registro>(`${this.API_USUARIOS}/${id}`, usuario);
  }

  deleteUsuario(id:number):Observable<void>{
    return this.http.delete<void>(`${this.API_USUARIOS}/${id}`);
  }

  patchUsuario(id:number, usuarioParcial:Partial<Registro>):Observable<any>{
  return this.http.patch(`${this.API_USUARIOS}/usuarios/${id}.json`, usuarioParcial);
}

}
