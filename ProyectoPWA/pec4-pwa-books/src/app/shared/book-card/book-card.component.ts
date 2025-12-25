import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { BookListItem, OpenLibraryService } from '../../services/open-library.service';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './book-card.component.html',
  styleUrl: './book-card.component.scss',
})
export class BookCardComponent {
  @Input({ required: true }) book!: BookListItem;
  @Output() select = new EventEmitter<BookListItem>();

  constructor(public ol: OpenLibraryService) {}

  onClick(): void {
    this.select.emit(this.book);
  }

  get coverUrl(): string | null {
  return this.book.cover_id ? this.ol.coverUrlById(this.book.cover_id, 'L') : null;
}

}
