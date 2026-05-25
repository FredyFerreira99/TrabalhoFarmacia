import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Medicamento } from '../types/types';

@Injectable({
  providedIn: 'root'
})
export class MedicamentosService {
  private readonly baseUrl = 'http://localhost:3000/medicamentos';

  constructor(private http: HttpClient) {}

  listar(): Observable<Medicamento[]> {
    return this.http.get<Medicamento[]>(this.baseUrl);
  }

  buscarPorId(id: number): Observable<Medicamento> {
    return this.http.get<Medicamento>(`${this.baseUrl}/${id}`);
  }

  cadastrar(payload: Omit<Medicamento, 'id'>): Observable<Medicamento> {
    return this.http.post<Medicamento>(this.baseUrl, payload);
  }

  alterar(id: number, payload: Omit<Medicamento, 'id'>): Observable<Medicamento> {
    return this.http.put<Medicamento>(`${this.baseUrl}/${id}`, payload);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}

