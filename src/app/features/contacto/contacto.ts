import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contacto.html',
})
export class Contacto implements OnInit {

  contacto = {
    nombre: '',
    correo: '',
    mensaje: ''
  };

  comentarios: any[] = [];

  private url = 'https://app-fire-ee460-default-rtdb.firebaseio.com/contactos.json';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.obtenerComentarios();
  }

  guardarMensaje() {
    this.http.post(this.url, this.contacto).subscribe({
      next: () => {
        alert('Mensaje enviado correctamente 🚀');
        this.contacto = { nombre: '', correo: '', mensaje: '' };
        this.obtenerComentarios(); // refresca lista
      },
      error: () => {
        alert('Error al enviar el mensaje ❌');
      }
    });
  }

  obtenerComentarios() {
    this.http.get<any>(this.url).subscribe(data => {
      this.comentarios = Object.values(data || {});
    });
  }
}