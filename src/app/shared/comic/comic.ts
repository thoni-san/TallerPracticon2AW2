import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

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

  private api = 'https://akabab.github.io/superhero-api/api/all.json';

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  ngOnInit() {
    this.cargarComics();
    this.route.queryParams.subscribe(params => {
    if (params['nombre']) {
      this.filtro = params['nombre'];
    }
  });
}

  cargarComics() {
    this.http.get<any[]>(this.api).subscribe(data => {
      this.comic = data.slice(0, 20).map(hero => ({
        nombre: hero.name,
        descripcion: hero.biography.fullName || 'Sin descripción',
        editorial: hero.biography.publisher || 'Comic',
        imagen: hero.images.sm,
        detalle: hero.work.occupation || 'Héroe del universo cómic'
      }));
    });
  }

  seleccionarComic(c: any) {
    this.comicSeleccionado = c;
  }

  get comicsFiltrados() {
    return this.comic.filter(c =>
      c.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }
}