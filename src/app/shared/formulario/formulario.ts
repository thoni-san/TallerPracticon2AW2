import { Component, inject, signal, OnInit } from '@angular/core';
import { RegistroService } from '../../services/registro-service';
import { Registro } from '../../models/registro';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit {

  private serviciosUsuario = inject(RegistroService);
  servicioAuth = inject(AuthService);

  listaUsuarios = signal<Registro[]>([]);

  nuevoComic: Registro = {
    id: 0,
    nombre: '',
    email: '',
    password: '',
    rol: 'ROLE_COMIC'
  };

  editando = false;

  ngOnInit() {
    this.obtenerUsuarios();
  }

  obtenerUsuarios() {
    this.serviciosUsuario.getUsuarios().subscribe((datosUsuarios: Registro[]) => {
      this.listaUsuarios.set(datosUsuarios);
    });
  }

  eliminarUsuario(id: number) {
    if (confirm('¿Desea eliminar el registro?')) {
      this.serviciosUsuario.deleteUsuario(id).subscribe(() => {
        alert('Usuario eliminado correctamente');
        this.obtenerUsuarios();
      });
    }
  }

  seleccionarParaEditar(user: Registro) {
    this.editando = true;

    this.nuevoComic = {
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      password: user.password,
      rol: user.rol
    };

    alert('Usuario seleccionado para editar');
  }

  guardarUsuario() {

    if (this.editando) {

      if (confirm('¿Desea editar el registro?')) {

        this.serviciosUsuario.putUsuario(this.nuevoComic.id!, this.nuevoComic)
        .subscribe(() => {

          alert('Usuario editado correctamente');

          this.obtenerUsuarios();

          this.resetear();

        });

      }

    } else {

      this.serviciosUsuario.postUsuarios(this.nuevoComic)
      .subscribe(() => {

        alert('Usuario registrado correctamente');

        this.obtenerUsuarios();

        this.resetear();

      });

    }

  }

  resetear() {
    this.editando = false;

    this.nuevoComic = {
      id: 0,
      nombre: '',
      email: '',
      password: '',
      rol: 'ROLE_COMIC'
    };
  }

}