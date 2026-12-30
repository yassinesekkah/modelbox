import { Component, input, output, signal } from '@angular/core';
import { Search } from '../search/search';
import { Provider } from '../../../../models/provider';
import { Model } from '../../../../models/model';

@Component({
  selector: 'app-filtrage',
  imports: [Search],
  templateUrl: './filtrage.html',
  styleUrl: './filtrage.css',
})
export class Filtrage {

  filterproviders = input.required<Provider[]>();
  selectedProvider = output<string>();

  resultCount = input.required<number>();

  //output pour passer search value en catalogue
  filterSearchChange = output<string>();

  onChangeReceive(value: string): void{

    this.filterSearchChange.emit(value);
  }

  onProviderChange(event: Event){
      const select = event.target as HTMLSelectElement;

      this.selectedProvider.emit(select.value);
  }
}
