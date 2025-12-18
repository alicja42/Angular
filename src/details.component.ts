import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PersonService } from './person.service';
import { CommonModule } from '@angular/common';
import { Person } from './person';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterLink],
  template: `
    <mat-card>
      <mat-card-title>Szczegóły</mat-card-title>

      @if (person) {
        <mat-card-content>
          <p><strong>imię:</strong> {{person.firstName}}</p>
          <p><strong>nazwisko:</strong> {{person.familyName}}</p>
          <p><strong>wiek:</strong> {{person.age}}</p>
          <p><strong>adres:</strong> {{person.address.street}} {{person.address.postCode}}, {{person.address.city}}</p>
        </mat-card-content>
      } @else {
        <p>nie znaleziono nikogo</p>
      }

      <mat-card-actions>
        <a mat-flat-button color="primary" routerLink="/">powrót</a>
      </mat-card-actions>
    </mat-card>
  `,
})
export class DetailsComponent {
  person: Person | null = null;

  constructor(route: ActivatedRoute, ps: PersonService) {
    route.params.subscribe(p => {
      this.person = ps.getOne(Number(p['id']));
    });
  }
}
