import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { BookListItem } from '../../services/open-library.service';

@Component({
  selector: 'app-book-grid',
  standalone: true,
  imports: [MatTableModule],
  templateUrl: './book-grid.component.html',
  styleUrl: './book-grid.component.scss',
})
export class BookGridComponent {
  @Input({ required: true }) data: BookListItem[] = [];
  @Output() select = new EventEmitter<BookListItem>();

  displayedColumns = ['title', 'authors', 'year'];

  onRowClick(row: BookListItem) {
    this.select.emit(row);
  }
}
