import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Person } from './person';
import { PersonService } from './person.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-person',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <h1>dodaj</h1>

    <form (ngSubmit)="save()">
      <label>imie:
        <input [(ngModel)]="person.firstName" name="fn">
      </label><br>

      <label>nazwisko:
        <input [(ngModel)]="person.familyName" name="ln">
      </label><br>

      <label>wiek:
        <input type="number" [(ngModel)]="person.age" name="age">
      </label><br>

      <h3>adres</h3>

      <label>miasto:
        <input [(ngModel)]="person.address.city" name="city">
      </label><br>

      <label>ulica:
        <input [(ngModel)]="person.address.street" name="street">
      </label><br>

      <label>kod pocztowy:
        <input [(ngModel)]="person.address.postCode" name="pc">
      </label><br>

      <button type="submit">zapisz</button>
    </form>
  `,
})
export class AddPersonComponent {
  person: Person = { address: {} };

  constructor(private ps: PersonService, private router: Router) {}

  save() {
    this.ps.add(this.person);
    this.router.navigateByUrl('/');
  }
}
