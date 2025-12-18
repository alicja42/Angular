import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card>
      <mat-card-title>404</mat-card-title>
      <mat-card-content>strona nie istnieje</mat-card-content>
    </mat-card>
  `,
})
export class NotFoundComponent {}
