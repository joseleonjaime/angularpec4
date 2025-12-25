import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { BookDetailComponent } from './pages/book-detail/book-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'book/:id',
    component: BookDetailComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];
