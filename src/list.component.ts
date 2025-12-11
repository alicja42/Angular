import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PersonService } from './person.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <h1>lista</h1>

    <button routerLink="/add">dodaj</button>

    @if (persons.length > 0) {
      <ul>
        @for (item of persons; let i = $index; track i) {
          <li>
            {{item.firstName}} {{item.familyName}} ({{item.age}})
            — <a [routerLink]="['/details', i]">szczegoly</a>
            — <button (click)="delete(i)">usun</button>
          </li>
        }
      </ul>
    } @else {
      <p>brak wpisow</p>
    }
  `,
})
export class ListComponent {
  persons = this.ps.getAll();

  constructor(private ps: PersonService) {}

  delete(index: number) {
    this.ps.remove(index);
    this.persons = this.ps.getAll();
  }
}
