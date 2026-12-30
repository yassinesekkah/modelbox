import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Model } from '../models/model';

@Injectable({
  providedIn: 'root',
})
export class ModelService {

  private readonly http = inject(HttpClient)

  getModels(){

    return this.http.get<Model[]>('http://localhost:3000/models');
  }

  getMessage(): string{
    
    return "Bonjour depuis modelService";
  }
}
