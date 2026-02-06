package org.com.ex.controller;

import org.com.ex.model.MovieDetails;
import org.com.ex.service.MovieServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class MovieController {

    @Autowired
    MovieServiceImpl movieService;

    @GetMapping("/movies")
    public ResponseEntity<?> getAllMovies(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer size){
        
        // If pagination parameters are provided, return paginated results
        if (page != null && size != null) {
            Pageable pageable = PageRequest.of(page, size);
            Page<MovieDetails> moviesPage = movieService.searchMoviesPage(search, pageable);
            return new ResponseEntity<>(moviesPage, HttpStatus.OK);
        }
        
        // Otherwise, return all results (for backward compatibility)
        List<MovieDetails> movieDetailsList = new ArrayList<>();
        if (search != null && !search.trim().isEmpty()) {
            movieDetailsList = movieService.searchMovies(search);
        } else {
            movieDetailsList = movieService.getMoviesList();
        }
        
        return new ResponseEntity<>(movieDetailsList, HttpStatus.OK);
    }

    @GetMapping("/movies/{id}")
    public ResponseEntity<MovieDetails> getMovieById(@PathVariable Long id){
        MovieDetails movie = movieService.getMovieById(id);
        if (movie != null) {
            return new ResponseEntity<>(movie, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @PostMapping("/movies")
    public ResponseEntity<MovieDetails> addMovies(@RequestBody MovieDetails movieDetails){
        movieService.addMovies(movieDetails);
        return  new ResponseEntity<>(movieDetails,HttpStatus.CREATED);
    }
}
