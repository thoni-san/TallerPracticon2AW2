import { Component, inject, signal, OnInit } from '@angular/core';
import { RegistroService } from '../../services/registro-service';
import { Registro } from '../../models/registro';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit {

  private serviciosUsuario = inject(RegistroService);
  

  listaUsuarios = signal<Registro[]>([]);

  nuevoComic: Registro = {
    name: '',
    email: '',
    phone: '',
    password:'',
    rol:'EMPLEADO'
  };

  editando = false;
servicioAuth = inject(AuthService);

  ngOnInit() {
    this.obtenerUsuarios();
  }

  obtenerUsuarios() {
    this.serviciosUsuario.getUsuarios().subscribe((datosUsuarios: Registro[]) => {
      this.listaUsuarios.set(datosUsuarios)
    });
  }

  eliminarUsuario(id: string) {
    if (confirm('¿Desea eliminar el registro?')) {
      this.serviciosUsuario.deleteUsuario(id).subscribe(() => {
        //this.listaUsuarios.set(this.listaUsuarios().filter(u => u.id !== id));
        this.obtenerUsuarios();
      })
    }
  }

  seleccionarParaEditar(user: Registro) {
    this.editando = true;
    this.nuevoComic = { ...user};
  }

  guardarUsuario() {
    console.log("USUARIO A GUARDAR", this.nuevoComic);
    if (this.editando && this.nuevoComic.id) {
      this.serviciosUsuario.putUsuario(this.nuevoComic.id, this.nuevoComic).subscribe(() => {
        this.obtenerUsuarios();
        this.resetear();
      });
    } else {
      this.serviciosUsuario.postUsuarios(this.nuevoComic).subscribe(() => {
        this.obtenerUsuarios();
        this.resetear();
      });
    }
  }

  resetear() {
    this.editando = false;
    this.nuevoComic = { name:'', email:'', phone:'', password:'', rol:'EMPLEADO' };
  }
}
