import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Model } from '../../../../models/model';
import { RouterLink } from '@angular/router';
import { ComparisonService } from '../../../../services/comparison-service';

@Component({
  selector: 'app-model-card',
  imports: [RouterLink],
  templateUrl: './model-card.html',
  styleUrl: './model-card.css',
})
export class ModelCard{

  private comparisonService = inject(ComparisonService);

  model = input.required<Model>();

  toggleComparison(): void{

    const currentModel = this.model();

    if(this.comparisonService.isSelected(currentModel.id)){

      this.comparisonService.remove(currentModel.id);

      console.log("remove", this.comparisonService.selectedModels());
    }
    else{
      this.comparisonService.add(currentModel);

      console.log("add: ", this.comparisonService.selectedModels());

    }
  }

  isSelected = computed(() => {

    return this.comparisonService.isSelected(this.model().id);
  });

  isDisabled = computed(() => {

    return this.comparisonService.isFull() && !this.isSelected();
  });

  







  
  
}
