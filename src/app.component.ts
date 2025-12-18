import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary">
      <span class="title">lab 14</span>
      <span class="spacer"></span>

      <a mat-flat-button color="primary" routerLink="/">lista</a>

      <a mat-flat-button color="accent" routerLink="/add">dodaj</a>
    </mat-toolbar>

    <div class="content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .title {
      font-weight: 500;
      letter-spacing: 0.5px;
    }

    .spacer {
      flex: 1;
    }

    .content {
      padding: 16px;
    }

    a[mat-flat-button] {
      margin-left: 8px;
    }
  `]
})
export class AppComponent {}
