import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>lab 12</h1>
    <nav>
      <a routerLink="/">lista</a> |
      <a routerLink="/add">dodaj</a>
    </nav>
    <hr />

    <router-outlet></router-outlet>
  `,
})
export class AppComponent {}
