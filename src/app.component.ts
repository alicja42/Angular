import { Component } from '@angular/core';
import { RandomComponent } from './random.component';
import { ListComponent } from './list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RandomComponent, ListComponent],
  template: `
    <h1>{{ title }}</h1>

    <h2>random</h2>
    <app-random [max]="7"></app-random>
    <app-random [max]="42"></app-random>

    <h2>list</h2>
    <app-list></app-list>
  `,
})
export class AppComponent {
  title = 'lab11';
}
