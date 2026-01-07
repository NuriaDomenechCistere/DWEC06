import { Component } from '@angular/core';
import { PalabrasApiService } from '../services/palabras-api.service';
import { PalabrasStorageService } from '../services/palabras-storage.service';
import { Palabra } from '../models/palabra';

@Component({
  selector: 'app-palabra',
  templateUrl: './palabra.component.html',
  styleUrl: './palabra.component.css',
  standalone: false
})
export class PalabraComponent {
  
  palabraBuscar: string = '';
  resultado: any = null;
  error: string = '';
  cargando: boolean = false;
  mensajeGuardado: string = '';

  constructor(
    private apiService: PalabrasApiService,
    private storageService: PalabrasStorageService
  ) {}

  buscar(): void {
    if (!this.palabraBuscar.trim()) {
      this.error = 'Por favor, ingresa una palabra';
      return;
    }

    this.cargando = true;
    this.error = '';
    this.resultado = null;
    this.mensajeGuardado = '';

    this.apiService.buscarPalabra(this.palabraBuscar.toLowerCase()).subscribe({
      next: (data: any) => {
        this.resultado = data[0];
        this.cargando = false;
      },
      error: (error: any) => {
        this.error = 'Palabra no encontrada en el diccionario';
        this.cargando = false;
      }
    });
  }

  guardarEnLista(): void {
    if (!this.resultado) return;

    const acepciones: string[] = [];
    this.resultado.meanings.forEach((meaning: any) => {
      meaning.definitions.forEach((def: any) => {
        acepciones.push(`(${meaning.partOfSpeech}) ${def.definition}`);
      });
    });

    const palabra: Palabra = {
      nombre: this.resultado.word,
      acepciones: acepciones.slice(0, 5)
    };

    this.storageService.guardarPalabra(palabra).subscribe({
      next: (response) => {
        this.mensajeGuardado = 'Palabra guardada en Mi Lista';
        console.log('Guardada:', response);
      },
      error: (error) => {
        this.mensajeGuardado = 'Error al guardar';
        console.error('Error:', error);
      }
    });
  }

 
}