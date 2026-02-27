import { Component } from '@angular/core';
import { Comic } from '../../models/comic';
import { DetalleComic } from "../../shared/detalle-comic/detalle-comic";

@Component({
  selector: 'app-consultas',
  imports: [DetalleComic],
  templateUrl: './consultas.html',
  styleUrl: './consultas.css',
})
export class Consultas {

  Comic=[
  {
    id:1,
    nombre:"Batman",
    especie:"Comic",
    historial:"El caballero oscuro regresa con nuevas historias.",
    imagen:"https://wallpapercave.com/wp/qxl38Q6.jpg"
  },
  {
    id:2,
    nombre:"Deadpool",
    especie:"Comic",
    historial:"Humor, acción y caos sin límites.",
    imagen:"https://avatars.pfptown.com/340/deadpool-pfp-3828.png"
  },
  {
    id:3,
    nombre:"Invisible",
    especie:"Comic",
    historial:"Un héroe joven en un mundo brutal.",
    imagen:"https://waltscomicshop.com/cdn/shop/files/art-of-invincible-hc-season-two-pre-order-437987.jpg?v=1730112114&width=450"
  },
  {
    id:4,
    nombre:"Spider-Man",
    especie:"Comic",
    historial:"Un gran poder conlleva gran responsabilidad.",
    imagen:"https://wallpapercave.com/wp/wp4540005.jpg"
  },
  {
    id:5,
    nombre:"Wolverine",
    especie:"Comic",
    historial:"Un guerrero indestructible marcado por la violencia y la redención.",
    imagen:"https://static0.cbrimages.com/wordpress/wp-content/uploads/2025/01/10-darkest-wolverine-comics-ever.jpg?q=49&fit=crop&w=220&h=182&dpr=2"
  },
  {
    id:6,
    nombre:"Joker",
    especie:"Comic",
    historial:"Donde reina la locura, él siempre tiene la última risa.",
    imagen:"https://preview.redd.it/striking-images-of-batmans-foes-13-13-the-joker-batman-art-v0-q87sntd6fvra1.jpg?width=640&crop=smart&auto=webp&s=8827800238a3fbdd1048dae59f4126bb156fc312"
  },
  {
    id:7,
    nombre:"Superman",
    especie:"Comic",
    historial:"El símbolo de esperanza que protege a la humanidad.",
    imagen:"https://www.comicbookherald.com/wp-content/uploads/2016/02/superman-1986.jpg"
  },
  {
    id:8,
    nombre:"Iron Man",
    especie:"Comic",
    historial:"Genio, millonario y héroe con armadura tecnológica.",
    imagen:"https://i.ebayimg.com/images/g/LNQAAeSw~gBpiP-R/s-l400.webp"
  },
  {
    id:9,
    nombre:"Captain America",
    especie:"Comic",
    historial:"El supersoldado que lucha por la justicia y la libertad.",
    imagen:"https://i.pinimg.com/originals/28/b2/bb/28b2bb35084efbb389d9e84fd2800c22.jpg"
  },
  {
    id:10,
    nombre:"Thor",
    especie:"Comic",
    historial:"El dios del trueno que defiende los nueve reinos.",
    imagen:"https://waltscomicshop.com/cdn/shop/files/thor-4-walt-simonson-variant-7694639.jpg?v=1764941832&width=791"
  },
  {
    id:11,
    nombre:"Hulk",
    especie:"Comic",
    historial:"Fuerza imparable nacida de la furia y la ciencia.",
    imagen:"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiseN0rtQlGj-4NN7amA9mx8rAGTFSE_OgJtp78iYcYVnhbzy_vPOpnZ7lWo_1FLlXW3UURC6Yr9b5RUbfNpLMCFnuXnn6apV-PkECAHSw5j0O_qtH75KS0CuuyvjWt8bUlNVfFOcyz_BU/s600/comics-hulk.jpg"
  },
  {
    id:12,
    nombre:"Flash",
    especie:"Comic",
    historial:"El velocista escarlata que protege la línea del tiempo.",
    imagen:"https://cdn.wallpapersafari.com/44/39/QtBIRc.jpg"
  },
  {
    id:13,
    nombre:"Wonder Woman",
    especie:"Comic",
    historial:"La princesa amazona guerrera por la paz mundial.",
    imagen:"https://m.media-amazon.com/images/I/71QvJX0PA5L.jpg"
  },
  {
    id:14,
    nombre:"Green Lantern",
    especie:"Comic",
    historial:"Un portador del anillo con el poder de la voluntad.",
    imagen:"https://http2.mlstatic.com/D_Q_NP_2X_964880-MLM83391069523_032025-E-comic-linterna-verde-8-castigo-capital-ron-marz-vid.webp"
  },
  {
    id:15,
    nombre:"Doctor Strange",
    especie:"Comic",
    historial:"El hechicero supremo protector de las dimensiones.",
    imagen:"https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/docstrange23.jpg"
  }
];
  
  comicSeleccionado: Comic | null = null;

  mensajeAviso:string='';

  verDetalles(comic:Comic){
    this.comicSeleccionado=comic;
  }

  procesarAviso(mensaje:string){
    this.mensajeAviso=mensaje;
  }
}