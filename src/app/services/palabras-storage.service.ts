import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Palabra } from '../models/palabra';

@Injectable({
  providedIn: 'root'
})
export class PalabrasStorageService {
  
  private API_URL = 'https://6958db0d6c3282d9f1d5f7dc.mockapi.io/palabras';
  
  constructor(private http: HttpClient) {}

  obtenerPalabras(): Observable<Palabra[]> {
    return this.http.get<Palabra[]>(this.API_URL);
  }

  obtenerPalabra(id: string): Observable<Palabra> {
    return this.http.get<Palabra>(`${this.API_URL}/${id}`);
  }

  guardarPalabra(palabra: Palabra): Observable<Palabra> {
    return this.http.post<Palabra>(this.API_URL, palabra);
  }

  actualizarPalabra(id: string, palabra: Palabra): Observable<Palabra> {
    return this.http.put<Palabra>(`${this.API_URL}/${id}`, palabra);
  }

  eliminarPalabra(id: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }

  contarPalabras(): Observable<Palabra[]> {
    return this.http.get<Palabra[]>(this.API_URL);
  }
}