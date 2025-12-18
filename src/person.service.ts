import { Injectable } from '@angular/core';
import { Person } from './person';

const STORAGE_KEY = 'persons';

@Injectable({ providedIn: 'root' })
export class PersonService {
  private load(): Person[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  }

  private save(data: Person[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  getAll(): Person[] {
    return this.load();
  }

  getOne(index: number): Person | null {
    return this.load()[index] || null;
  }

  add(person: Person) {
    const list = this.load();
    list.push(person);
    this.save(list);
  }

  remove(index: number) {
    const list = this.load();
    list.splice(index, 1);
    this.save(list);
  }
}
