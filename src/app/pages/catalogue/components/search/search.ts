import { Component, output } from '@angular/core';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {

  searchChange = output<string>();

  onSearchChange(event: Event): void{

    const input = event.target as HTMLInputElement;

    this.searchChange.emit(input.value);
  }
}
