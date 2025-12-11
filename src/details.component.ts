import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PersonService } from './person.service';
import { CommonModule } from '@angular/common';
import { Person } from './person';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>szczegoly</h1>

    @if (person) {
      <div>
        <p>imie: {{person!.firstName}}</p>
        <p>nazwisko: {{person!.familyName}}</p>
        <p>wiek: {{person!.age}}</p>

        <h3>adres</h3>
        <p>
          {{person!.address.city}},
          {{person!.address.street}},
          {{person!.address.postCode}}
        </p>
      </div>
    } @else {
      <p>nikogo nie znaleziono</p>
    }
  `,
})
export class DetailsComponent {
  person: Person | null = null;

  constructor(route: ActivatedRoute, ps: PersonService) {
    route.params.subscribe((p) => {
      const index = Number(p['id']);
      this.person = ps.getOne(index);
    });
  }
}
