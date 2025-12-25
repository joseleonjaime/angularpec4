import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface BookListItem {
  id: number;
  title: string;
  authors: string[];           
  first_publish_year?: number; 
  cover_id?: string;           
}

export interface BookDetail {
  id: number;
  title: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  images: string[];
}

@Injectable({ providedIn: 'root' })
export class OpenLibraryService {
  private readonly base = 'https://dummyjson.com';

  constructor(private http: HttpClient) {}

  // LISTADO
  getProgrammingBooks(limit = 24): Observable<BookListItem[]> {
    return this.http.get<any>(`${this.base}/products?limit=${limit}`).pipe(
      map((res) =>
        (res.products ?? []).map((p: any) => ({
          id: p.id,
          title: p.title,
          authors: [p.brand, p.category].filter(Boolean),
          first_publish_year: p.rating,
          cover_id: p.thumbnail
        }))
      )
    );
  }

  // DETALLE
  getWorkDetail(id: number): Observable<BookDetail> {
    return this.http.get<BookDetail>(`${this.base}/products/${id}`);
  }

  // “Portada”
  coverUrlById(coverUrl: string, _size: 'S' | 'M' | 'L' = 'L'): string {
    return coverUrl;
  }
}
