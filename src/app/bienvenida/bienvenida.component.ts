import { Component, OnInit } from '@angular/core';
import { PalabrasStorageService } from '../services/palabras-storage.service';

@Component({
  selector: 'app-bienvenida',
  templateUrl: './bienvenida.component.html',
  styleUrl: './bienvenida.component.css',
  standalone: false
})
export class BienvenidaComponent implements OnInit {
  
  cantidadPalabras: number = 0;
  cargando: boolean = false;

  constructor(private storageService: PalabrasStorageService) {
  }

  ngOnInit(): void {
    this.actualizarContador();
  }

  actualizarContador(): void {
    this.cargando = true;
    console.log('Actualizando el contador de palabras guardadas...');
    
    this.storageService.obtenerPalabras().subscribe({  
      next: (palabras) => {
        this.cantidadPalabras = palabras.length;
        this.cargando = false;
        console.log('Cantidad:', this.cantidadPalabras);
      },
      error: (error) => {
        console.error('Error en Componente Bienvenida:', error);
        this.cantidadPalabras = 0;
        this.cargando = false;
      }
    });
  }
}