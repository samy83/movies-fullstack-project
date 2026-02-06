import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatPaginatorModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {

  searchText = '';

  movies = signal<Movie[]>([]);
  loading = false;

  // Pagination properties
  pageSize = 5;
  pageIndex = 0;
  totalElements = 0;

  constructor(private movieService: MovieService, private router: Router) {}

  ngOnInit() {
    this.loadMoviesPage();
  }

  loadMoviesPage() {
    this.loading = true;

    this.movieService.getMoviesPage(this.pageIndex, this.pageSize, this.searchText || undefined).subscribe({
      next: (data) => {
        this.movies.set(data.content);
        this.totalElements = data.totalElements;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load movies', err);
        this.loading = false;
      }
    });
  }

  search() {
    // Reset to first page when searching
    this.pageIndex = 0;
    this.loadMoviesPage();
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadMoviesPage();
  }

  viewDetails(movieId: number) {
    this.router.navigate(['/details', movieId]);
  }

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = 'https://via.placeholder.com/100x140?text=No+Image';
  }
}