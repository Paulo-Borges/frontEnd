import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Membro } from '../models/Membros';

@Injectable({
  providedIn: 'root',
})
export class MembroService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7103/api/Membros';
  private readonly apiUrlTemperatura = 'https://localhost:7103/WeatherForecast';

  //ENDPOINTS
  GetMembros(): Observable<Membro[]> {
    return this.http.get<Membro[]>(this.apiUrl);
  }

  GetTemperatura(): Observable<any> {
    return this.http.get<any[]>(this.apiUrlTemperatura);
  }
}
