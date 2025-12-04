import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from './random.service';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <button (click)="generate()">generuj liczbe (max: {{ max }})</button>

      <p *ngIf="value !== null">
        wylosowano: <strong>{{ value }}</strong>
      </p>

      <p *ngIf="value !== null"
         [style.color]="value <= max * 0.5 ? 'green' : 'red'">
        {{ comment }}
      </p>
    </div>
    <hr>
  `,
})
export class RandomComponent {
  @Input() max = 10;

  value: number | null = null;
  comment = '';

  constructor(private randomService: RandomService) {}

  generate() {
    this.value = this.randomService.getRandom(this.max);

    if (this.value <= this.max * 0.5) {
      this.comment = 'liczba mniejsza lub rowna 50% zakresu';
    } else {
      this.comment = 'liczba wieksza niz 50% zakresu';
    }
  }
}
