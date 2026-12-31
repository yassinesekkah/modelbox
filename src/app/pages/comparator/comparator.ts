import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ComparisonService } from '../../services/comparison-service';
import { Model } from '../../models/model';
import { ComparisonTable } from './components/comparison-table/comparison-table';

@Component({
  selector: 'app-comparator',
  imports: [RouterLink, ComparisonTable],
  templateUrl: './comparator.html',
  styleUrl: './comparator.css',
})
export class Comparator {

  private comparisonService = inject(ComparisonService);

  models = this.comparisonService.selectedModels;


  // ngOnInit(){
  //   console.log("from comparator page", this.models());
  // }

  onReceiveClickRemoveBtn(id: string): void{

    this.comparisonService.remove(id);
  }

  onClearBtnClick(){
    this.comparisonService.clear();
  }
} 
