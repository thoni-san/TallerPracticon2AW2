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
    {id:1, nombre:"Batman", especie:"Comic", historial:"El caballero oscuro regresa con nuevas historias."},
    {id:2, nombre:"Deadpool", especie:"Comic", historial:"Humor, acción y caos sin límites."},
    {id:3, nombre:"Invisible", especie:"Comic", historial:"Un héroe joven en un mundo brutal."},
    {id:4, nombre:"Spider-Man", especie:"Comic", historial:"Un gran poder conlleva gran responsabilidad."},
    {id:5, nombre:"Wolverine", especie:"Comic", historial:"Un guerrero indestructible marcado por la violencia y la redención."},
    {id:6, nombre:"Joker", especie:"Comic", historial:"Donde reina la locura, él siempre tiene la última risa."},
    {id:7, nombre:"Superman", especie:"Comic", historial:"El símbolo de esperanza que protege a la humanidad."},
    {id:8, nombre:"Iron Man", especie:"Comic", historial:"Genio, millonario y héroe con armadura tecnológica."},
    {id:9, nombre:"Captain America", especie:"Comic", historial:"El supersoldado que lucha por la justicia y la libertad."},
    {id:10, nombre:"Thor", especie:"Comic", historial:"El dios del trueno que defiende los nueve reinos."},
    {id:11, nombre:"Hulk", especie:"Comic", historial:"Fuerza imparable nacida de la furia y la ciencia."},
    {id:12, nombre:"Flash", especie:"Comic", historial:"El velocista escarlata que protege la línea del tiempo."},
    {id:13, nombre:"Wonder Woman", especie:"Comic", historial:"La princesa amazona guerrera por la paz mundial."},
    {id:14, nombre:"Green Lantern", especie:"Comic", historial:"Un portador del anillo con el poder de la voluntad."},
    {id:15, nombre:"Doctor Strange", especie:"Comic", historial:"El hechicero supremo protector de las dimensiones."}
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