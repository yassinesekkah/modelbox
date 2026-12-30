import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Provider } from '../models/provider';

@Injectable({
  providedIn: 'root',
})
export class ProviderService {

  private readonly http = inject(HttpClient);

  getProviders(){

    return this.http.get<Provider[]>('http://localhost:3000/providers');
  }
}
