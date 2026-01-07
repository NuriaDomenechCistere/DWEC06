import { Component, OnInit } from '@angular/core';
import { PalabrasStorageService } from '../services/palabras-storage.service';
import { Palabra } from '../models/palabra';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',
  styleUrl: './listado.component.css',
  standalone: false
})
export class ListadoComponent implements OnInit {

  palabras: Palabra[] = [];
  mostrarFormulario: boolean = false;
  modoEdicion: boolean = false;
  cargando: boolean = false;
  error: string = '';

  palabraForm: Palabra = {
    nombre: '',
    acepciones: ['']
  };

  idEditando: string | undefined;

  constructor(private storageService: PalabrasStorageService) {

  }

  ngOnInit(): void {
    this.cargarPalabras();
  }

  cargarPalabras(): void {
    this.cargando = true;
    this.error = '';



    this.storageService.obtenerPalabras().subscribe({
      next: (data) => {

        this.palabras = data;
        this.cargando = false;
      },
      error: (error) => {
        this.error = 'Error al cargar palabras';
        this.cargando = false;
      }
    });
  }

  abrirFormularioCrear(): void {
    this.mostrarFormulario = true;
    this.modoEdicion = false;
    this.palabraForm = {
      nombre: '',
      acepciones: ['']
    };
    this.idEditando = undefined;
  }

  editarPalabra(palabra: Palabra): void {

    this.mostrarFormulario = true;
    this.modoEdicion = true;
    this.idEditando = palabra.id;
    this.palabraForm = {
      nombre: palabra.nombre,
      acepciones: [...palabra.acepciones]
    };

  }

  guardarPalabra(): void {

    if (!this.palabraForm.nombre.trim()) {
      alert('Añadir un nombre de palabra es obligatorio');
      return;
    }

    this.palabraForm.acepciones = this.palabraForm.acepciones
      .filter(a => a.trim() !== '');

    if (this.palabraForm.acepciones.length === 0) {
      alert('Debes añadir al menos una acepción');
      return;
    }

    if (this.modoEdicion && this.idEditando) {
      // ACTUALIZAR

      this.storageService.actualizarPalabra(this.idEditando, this.palabraForm).subscribe({
        next: (response) => {
          alert('Palabra actualizada');
          this.cancelarFormulario();
          this.cargarPalabras();
        },
        error: (error) => {
          alert('Error al actualizar la palabra: ' + error.message);
        }
      });
    } else {
      // CREAR
      this.storageService.guardarPalabra(this.palabraForm).subscribe({
        next: (response) => {
          alert('Nueva palabra creada');
          this.cancelarFormulario();
          this.cargarPalabras();
        },
        error: (error) => {
          console.error('Error al crear una palabra:', error);
          alert('Error al crear la palabra: ' + error.message);
        }
      });
    }
  }

  eliminarPalabra(id: string | undefined): void {
  if (!id) return;
  
  if (confirm('¿Estás seguro de eliminar esta palabra?')) {
    this.storageService.eliminarPalabra(id).subscribe({
      next: () => {
        this.cargarPalabras();
      },
      error: (error) => {
        alert('Error al eliminar la palabra');
      }
    });
  }
}

agregarAcepcion(): void {
  if (this.palabraForm.acepciones.length < 5) {
    this.palabraForm.acepciones.push('');
  }
}

eliminarAcepcion(index: number): void {
  if (this.palabraForm.acepciones.length > 1) {
    this.palabraForm.acepciones.splice(index, 1);
  }
}

cancelarFormulario(): void {
  this.mostrarFormulario = false;
  this.modoEdicion = false;
  this.idEditando = undefined;
  this.palabraForm = {
    nombre: '',
    acepciones: ['']
  };
}
}