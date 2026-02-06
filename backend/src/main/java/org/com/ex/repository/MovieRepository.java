package org.com.ex.repository;

import org.com.ex.model.MovieDetails;
import org.springframework.data.convert.ReadingConverter;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovieRepository extends JpaRepository<MovieDetails,Long> {
    // Find movies by title containing the search term (case-insensitive)
    List<MovieDetails> findByTitleContainingIgnoreCase(String title);
    
    // Find movies by title with pagination
    Page<MovieDetails> findByTitleContainingIgnoreCase(String title, Pageable pageable);
}
