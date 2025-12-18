import { Routes } from '@angular/router';
import { ListComponent } from './list.component';
import { AddPersonComponent } from './add-person.component';
import { DetailsComponent } from './details.component';
import { NotFoundComponent } from './not-found.component';

export const routes: Routes = [
  { path: '', component: ListComponent },
  { path: 'add', component: AddPersonComponent },
  { path: 'details/:id', component: DetailsComponent },
  { path: '**', component: NotFoundComponent },
];
