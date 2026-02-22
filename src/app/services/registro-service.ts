import { HttpClient } from '@angular/common/http';
import { inject, Injectable, resolveForwardRef } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Registro } from '../models/registro';

@Injectable({
  providedIn: 'root',
})
export class RegistroService {

  private http = inject(HttpClient);

  private API_USUARIOS = 'https://app-fire-ee460-default-rtdb.firebaseio.com/';

  /*getUsuarios(): Observable<Registro[]> {
    return this.http.get<Registro[]>(this.API_USUARIOS);
  }*/

    getUsuarios():Observable<Registro[]>{
      return this.http.get<{[key:string]:Registro}>(`${this.API_USUARIOS}/usuarios.json`).pipe(
        map(respuesta =>{
          if(!respuesta){
            return [];
          }
          return Object.keys(respuesta).map(id =>{
            const usuarioConId = { ...respuesta[id], id:id};
            return usuarioConId;
          });
        })
      );
    }

  postUsuarios(usuario: Registro): Observable<Registro> {
    return this.http.post<Registro>(`${this.API_USUARIOS}/usuarios.json`, usuario);
  }

  putUsuario(id:string, usuario:Registro):Observable<Registro>{
    return this.http.put<Registro>(`${this.API_USUARIOS}/usuarios/${id}.json`, usuario);
  }

  deleteUsuario(id:string):Observable<void>{
    return this.http.delete<void>(`${this.API_USUARIOS}/usuarios/${id}.json`);
  }

  patchUsuario(id:string, usuarioParcial:Partial<Registro>):Observable<any>{
  return this.http.patch(`${this.API_USUARIOS}/usuarios/${id}.json`, usuarioParcial);
}

}
