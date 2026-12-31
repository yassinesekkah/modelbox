import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';
import { ModelDetail } from './pages/model-detail/model-detail';
import { Comparator } from './pages/comparator/comparator';

export const routes: Routes = [
    {path: '', component: Catalogue},
    {path: 'models/:id', component: ModelDetail},
    {path: 'comparator', component: Comparator}
];
