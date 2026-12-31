import { Component, input } from '@angular/core';
import { Model } from '../../../../models/model';
import { ModelCard } from '../model-card/model-card';

@Component({
  selector: 'app-catalogue-list',
  imports: [ModelCard],
  templateUrl: './catalogue-list.html',
  styleUrl: './catalogue-list.css',
})
export class CatalogueList {

  models = input<Model[]>();


}
