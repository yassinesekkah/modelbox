import { Component, input, output } from '@angular/core';
import { Model } from '../../../../models/model';
import { CompactNumberPipe } from '../../../../pipes/compact-number-pipe';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-comparison-table',
  imports: [CompactNumberPipe, CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './comparison-table.html',
  styleUrl: './comparison-table.css',
})
export class ComparisonTable {

  selectedModels = input.required<Model[]>();

  removeBtn = output<string>();

  onRemoveBtn(id: string){
    this.removeBtn.emit(id);
  }
}
