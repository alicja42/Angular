import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PersonService } from './person.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <mat-card class="list-card">
      <mat-card-title class="list-title">Lista</mat-card-title>

      <mat-card-actions>
        <button mat-flat-button color="primary" routerLink="/add">dodaj osobę</button>
      </mat-card-actions>

      @if (persons.length > 0) {
        <div class="list">
          @for (item of persons; let i = $index; track i) {

            <div class="list-row">
              <div class="text">
                {{ item.firstName }} {{ item.familyName }}
                <span class="age">({{ item.age }})</span>
              </div>

              <div class="buttons">
                <a mat-flat-button color="primary" class="details-btn" [routerLink]="['/details', i]">szczegóły</a>

                <button mat-mini-fab color="warn" aria-label="usuń" (click)="delete(i)">
                  <mat-icon>delete</mat-icon>
                </button>
              </div>
            </div>

          }
        </div>
      } @else {
        <p>brak wpisów</p>
      }
    </mat-card>
  `,
  styles: [`
    .list-card {
      padding: 8px;
    }

    .list-title {
      font-size: 22px;
      font-weight: 500;
      margin-bottom: 8px;
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .list-row {
      display: flex;
      align-items: center;
      padding: 14px 16px;
      border-radius: 16px;
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
    }

    .text {
      flex: 1;
      font-size: 16px;
    }

    .age {
      opacity: 0.7;
    }

    .buttons {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .details-btn {
      color: white !important;
    }
  `]
})
export class ListComponent {
  persons = this.ps.getAll();

  constructor(private ps: PersonService) {}

  delete(index: number) {
    this.ps.remove(index);
    this.persons = this.ps.getAll();
  }
}
