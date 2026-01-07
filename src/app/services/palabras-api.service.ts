import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PalabrasApiService {
  
  private url: string = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

  constructor(private http: HttpClient) {}

  buscarPalabra(palabra: string): Observable<any> {
    return this.http.get<any>(`${this.url}${palabra}`);
  }
}