import { Component, input } from '@angular/core';
import { Model } from '../../../../models/model';

@Component({
  selector: 'app-model-card',
  imports: [],
  templateUrl: './model-card.html',
  styleUrl: './model-card.css',
})
export class ModelCard {

  model = input.required<Model>();
  
  // model = "Claude Opus 5.6";
  // provider = "Anthropic";
  // type = 'Multimodal';
  // status = 'Disponible';
  // description = "Modèle haut de gamme d'Anthropic, conçu pour le code et les tâches d'agent de longue durée.";
  // contextSize = '1 M tokens';
  // inputPrice = 4;
  // outputPrice = 20;
}
