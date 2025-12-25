import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { OpenLibraryService, BookDetail } from '../../services/open-library.service';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatTabsModule, MatProgressSpinnerModule],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.scss',
})
export class BookDetailComponent implements OnInit {
  loading = true;
  showAll = false;
  detail: BookDetail | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: OpenLibraryService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getWorkDetail(id).subscribe({
      next: (d) => {
        this.detail = d;
        this.loading = false;
      },
      error: () => {
        this.detail = null;
        this.loading = false;
      },
    });
  }

  back(): void {
    this.router.navigateByUrl('/');
  }

  toggleAll(): void {
    this.showAll = !this.showAll;
  }
}
