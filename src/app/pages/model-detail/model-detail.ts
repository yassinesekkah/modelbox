import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ModelService } from '../../services/model-service';
import { Model } from '../../models/model';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { CompactNumberPipe } from '../../pipes/compact-number-pipe';

@Component({
  selector: 'app-model-detail',
  imports: [
    RouterLink,
    DatePipe,
    CurrencyPipe,
    DecimalPipe,
    CompactNumberPipe
  ],
  templateUrl: './model-detail.html',
  styleUrl: './model-detail.css',
})
export class ModelDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private modelService = inject(ModelService);

  id = this.route.snapshot.paramMap.get('id');

  model = signal<Model | null>(null);

  ngOnInit(): void {

    if (this.id) {

      this.modelService.getModelById(this.id).subscribe({

        next: (data) => this.model.set(data),
        error: (err) => console.log(err)
      });
    }
  }
}
