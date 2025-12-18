import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Person } from './person';
import { PersonService } from './person.service';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule, MatButtonModule, MatCardModule],
  template: `
    <mat-card class="form-card">
      <mat-card-title>Dodawanie</mat-card-title>

      <form (ngSubmit)="save()" class="form">
        <mat-form-field appearance="fill">
          <mat-label>imię</mat-label>
          <input matInput [(ngModel)]="person.firstName" name="fn">
        </mat-form-field>

        <mat-form-field appearance="fill">
          <mat-label>nazwisko</mat-label>
          <input matInput [(ngModel)]="person.familyName" name="ln">
        </mat-form-field>

        <mat-form-field appearance="fill">
          <mat-label>wiek</mat-label>
          <input matInput type="number" [(ngModel)]="person.age" name="age">
        </mat-form-field>

        <mat-form-field appearance="fill">
          <mat-label>miasto</mat-label>
          <input matInput [(ngModel)]="person.address.city" name="city">
        </mat-form-field>

        <mat-form-field appearance="fill">
          <mat-label>ulica</mat-label>
          <input matInput [(ngModel)]="person.address.street" name="street">
        </mat-form-field>

        <mat-form-field appearance="fill">
          <mat-label>kod pocztowy</mat-label>
          <input matInput [(ngModel)]="person.address.postCode" name="pc">
        </mat-form-field>

        <button mat-flat-button color="primary" type="submit">
          zapisz
        </button>
      </form>
    </mat-card>
  `,
  styles: [`
    .form-card {
      max-width: 500px;
      margin: 0 auto;
    }

    .form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
  `]
})
export class AddPersonComponent {
  person: Person = { address: {} };

  constructor(private ps: PersonService, private router: Router) {}

  save() {
    this.ps.add(this.person);
    this.router.navigateByUrl('/');
  }
}
