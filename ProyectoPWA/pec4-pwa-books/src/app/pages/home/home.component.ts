import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { trigger, transition, style, animate } from '@angular/animations';

import { BookCardComponent } from '../../shared/book-card/book-card.component';
import { BookGridComponent } from '../../shared/book-grid/book-grid.component';
import { BookListItem, OpenLibraryService } from '../../services/open-library.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    BookCardComponent,
    BookGridComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(8px)' }),
        animate(
          '220ms ease-out',
          style({ opacity: 1, transform: 'translateY(0)' })
        ),
      ]),
    ]),
  ],
})
export class HomeComponent implements OnInit {
  loading = true;
  viewMode: 'cards' | 'table' = 'cards';
  books: BookListItem[] = [];
  errorMsg: string | null = null;

  constructor(private api: OpenLibraryService, private router: Router) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
    this.errorMsg = null;

    this.api.getProgrammingBooks(24).subscribe({
      next: (data) => {
        this.books = data;
        this.loading = false;
      },
      error: () => {
        this.books = [];
        this.errorMsg = 'No se han podido cargar los datos de la API.';
        this.loading = false;
      },
    });
  }

  setMode(mode: 'cards' | 'table'): void {
    this.viewMode = mode;
  }

  openDetail(book: BookListItem): void {
   
    this.router.navigateByUrl(`/book/${book.id}`);
  }
}
