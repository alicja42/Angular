import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>404 - strona nie istnieje</h1>
  `,
})
export class NotFoundComponent {}
