import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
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

  private api = 'https://akabab.github.io/superhero-api/api/all.json';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.cargarComics();
  }

  cargarComics() {
    this.http.get<any[]>(this.api).subscribe(data => {
      // Convertimos los datos de la API al formato de tu arreglo
      this.comic = data.slice(0, 20).map(hero => ({
        nombre: hero.name,
        especie: hero.biography.publisher || 'Comic',
        urgencia: this.generarUrgencia(),
        recuperacion: Math.floor(Math.random() * 100) + 1
      }));
    });
  }

  generarUrgencia(): string {
    const niveles = ['alta', 'media', 'baja'];
    return niveles[Math.floor(Math.random() * niveles.length)];
  }

  get comicsFiltrados() {
    return this.comic.filter(c =>
      c.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }
}