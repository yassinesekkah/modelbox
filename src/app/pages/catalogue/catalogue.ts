import { Component, computed, inject, signal} from '@angular/core';
import { ModelCard } from './components/model-card/model-card';
import { ModelService } from '../../services/model-service';
import { Model } from '../../models/model';
import { ProviderService } from '../../services/provider-service';
import { Provider } from '../../models/provider';
import { Filtrage } from './components/filtrage/filtrage';
import { ComparisonService } from '../../services/comparison-service';
import { RouterLink } from '@angular/router';
import { CatalogueList } from './components/catalogue-list/catalogue-list';

@Component({
  selector: 'app-catalogue',
  imports: [ModelCard, Filtrage, RouterLink, CatalogueList],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {

  private modelService = inject(ModelService);
  private providerService = inject(ProviderService);
  private comparisonService = inject(ComparisonService);

  //list pour stocker data
  readonly models = signal<Model[]>([]);
  providers = signal<Provider[]>([]);

  ngOnInit(): void{

    this.modelService.getModels().subscribe({

      next: (models) => {
        this.models.set(models);

      }
    })

    this.providerService.getProviders().subscribe({

      next: (providers) => {
        this.providers.set(providers);
      }
    })
  }

  //provider select signal
  readonly selectedProvider = signal<string>('');

  onReceiveProviderSelect(value: string): void{

    this.selectedProvider.set(value);
  }

  //search signal
  search = signal<string>('');

  onReceiveInput(value: string): void{
    this.search.set(value);
    
  }


  //function pour filtrer par model traiter select 
  readonly filtredModels = computed(() => {
    const provider = this.selectedProvider();

    if(provider == ''){
      return this.models();
    }

    return this.models().filter(mo => mo.provider == provider);
  });


  readonly filtredModelsWithSearch = computed(() => {
    const search = this.search().trim().toLocaleLowerCase();

    if(search == ''){
      return this.filtredModels();
    }

    return this.filtredModels().filter(mo => 
      mo.name.toLocaleLowerCase().includes(search) ||
      mo.provider.toLocaleLowerCase().includes(search)
    );
  })


  onProviderChange(event: Event): void{

    const select = event.target as HTMLSelectElement;

    this.selectedProvider.set(select.value);

    console.log(select.value);
  }

  selectedCount = this.comparisonService.selectedCount;
  

}
