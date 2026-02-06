package org.com.ex.service;

import org.com.ex.model.MovieDetails;
import org.com.ex.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class MovieServiceImpl {

    @Autowired
    MovieRepository movieRepository;

    public List<MovieDetails> getMoviesList(){
        List<MovieDetails> movieDetailsList = new ArrayList<>();
        movieRepository.findAll().forEach(movieDetailsList::add);
        return movieDetailsList;
    }

    public Page<MovieDetails> getMoviesPage(Pageable pageable){
        return movieRepository.findAll(pageable);
    }

    public List<MovieDetails> searchMovies(String searchTerm){
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            return getMoviesList();
        }
        return movieRepository.findByTitleContainingIgnoreCase(searchTerm.trim());
    }

    public Page<MovieDetails> searchMoviesPage(String searchTerm, Pageable pageable){
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            return getMoviesPage(pageable);
        }
        return movieRepository.findByTitleContainingIgnoreCase(searchTerm.trim(), pageable);
    }

    public MovieDetails addMovies(MovieDetails movieDetails){
        movieRepository.save(movieDetails);
        return movieDetails;
    }

    public MovieDetails getMovieById(Long id){
        return movieRepository.findById(id).orElse(null);
    }

}
