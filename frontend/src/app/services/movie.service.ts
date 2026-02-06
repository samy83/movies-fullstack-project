import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie.model';

export interface MoviePage {
  content: Movie[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiUrl = 'http://localhost:8080/api/movies';

  constructor(private http: HttpClient) {}

  getMovies(searchText?: string): Observable<Movie[]> {
    if (searchText) {
      return this.http.get<Movie[]>(`${this.apiUrl}?search=${searchText}`);
    }
    return this.http.get<Movie[]>(this.apiUrl);
  }

  getMoviesPage(page: number, size: number, searchText?: string): Observable<MoviePage> {
    let url = `${this.apiUrl}?page=${page}&size=${size}`;
    if (searchText) {
      url += `&search=${searchText}`;
    }
    return this.http.get<MoviePage>(url);
  }

  getMovieById(id: number): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/${id}`);
  }
}