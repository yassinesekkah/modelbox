import { computed, Injectable, signal } from '@angular/core';
import { Model } from '../models/model';

@Injectable({
  providedIn: 'root',
})
export class ComparisonService {

  selectedModels = signal<Model[]>([]);

  isSelected(id: string): boolean{

    return this.selectedModels().some(model => model.id == id);
  }

  isFull = computed(() =>{

    return this.selectedModels().length >= 3
  });

  add(model: Model): void{

    if(this.isSelected(model.id)){
        return;
    }

    if(this.selectedModels().length >= 3){
      return;
    }

    this.selectedModels.update(currentModels => [...currentModels, model]);
  }

  remove(id: string): void{

    if(!this.isSelected(id)){
      
    }

    this.selectedModels.update(currentModels => 
      currentModels.filter(model => model.id != id)
    );
  }

  selectedCount = computed(() => {
    return this.selectedModels().length
  });

  clear(){
    this.selectedModels.set([]);
  }
}
