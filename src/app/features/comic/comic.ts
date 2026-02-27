import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-comic',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comic.html',
  styleUrl: './comic.css',
})
export class Comic implements OnInit {

  filtro: string = '';

  comic: any[] = [];

  comicSeleccionado: any = null;

  cargando = false;

  private http = inject(HttpClient);

  private api = 'https://akabab.github.io/superhero-api/api/all.json';


  ngOnInit() {
    this.cargarComics();
  }


  cargarComics() {

    this.cargando = true;

    this.http.get<any[]>(this.api).subscribe({

      next: (data) => {

        this.comic = data.slice(0, 50).map(hero => ({
          nombre: hero.name,
          descripcion: hero.biography.fullName || 'Sin descripción',
          editorial: hero.biography.publisher || 'Comic',
          imagen: hero.images.sm,
          detalle: hero.work.occupation || 'Héroe del universo cómic'
        }));

        this.cargando = false;

      },

      error: () => {

        alert('Error al cargar la API');

        this.cargando = false;

      }

    });

  }


  seleccionarComic(c: any) {
    this.comicSeleccionado = c;
  }


  get comicsFiltrados() {

    if(!this.filtro){
      return this.comic;
    }

    return this.comic.filter(c =>
      c.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );

  }

}