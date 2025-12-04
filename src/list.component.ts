import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <input [(ngModel)]="newItem" placeholder="wpisz tekst">
      <button (click)="addItem()">dodaj</button>

      <ul>
        <li *ngFor="let item of items; let i = index">
          {{ item }}
          <a href="#" (click)="removeItem(i)">usuń</a>
        </li>
      </ul>
    </div>
  `,
})
export class ListComponent {
  newItem = '';
  items: string[] = [];

  addItem() {
    if (this.newItem.trim()) {
      this.items.push(this.newItem.trim());
      this.newItem = '';
    }
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }
}
