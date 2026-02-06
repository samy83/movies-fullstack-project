import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './details.html',
  styleUrl: './details.scss'
})
export class DetailsComponent implements OnInit {
  // Force reload
  movie = signal<Movie | null>(null);
  loading = signal<boolean>(false);
  error = signal<boolean>(false);
  imageLoading = signal<boolean>(true);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadMovieDetails(+id);
    }
  }

  loadMovieDetails(id: number) {
    console.log('Loading movie with ID:', id);
    this.loading.set(true);
    this.error.set(false);
    this.imageLoading.set(true);

    this.movieService.getMovieById(id).subscribe({
      next: (data) => {
        console.log('Movie data received:', data);
        this.movie.set(data);
        this.loading.set(false);
        console.log('Loading set to false');
      },
      error: (err) => {
        console.error('Failed to load movie details', err);
        this.error.set(true);
        this.loading.set(false);
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  onImageError(event: Event) {
    // Set a placeholder image if the original fails to load
    (event.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450?text=No+Image';
    this.imageLoading.set(false);
  }

  onImageLoad() {
    this.imageLoading.set(false);
  }
}
