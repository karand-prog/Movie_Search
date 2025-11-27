package com.omdb.backend.controller;

import com.omdb.backend.dto.FavoriteRequest;
import com.omdb.backend.model.FavoriteMovie;
import com.omdb.backend.model.OmdbMovieDetail;
import com.omdb.backend.model.OmdbSearchResponse;
import com.omdb.backend.service.FavoritesService;
import com.omdb.backend.service.MovieService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;
import java.util.Map;

@RestController
@RequestMapping("/api")
@Validated
public class MovieController {

    private final MovieService movieService;
    private final FavoritesService favoritesService;

    public MovieController(MovieService movieService, FavoritesService favoritesService) {
        this.movieService = movieService;
        this.favoritesService = favoritesService;
    }

    @GetMapping("/search")
    public OmdbSearchResponse search(
            @RequestParam @NotBlank(message = "query parameter is required") String query,
            @RequestParam(required = false) String type,
            @RequestParam(defaultValue = "1") int page) {
        return movieService.search(query.trim(), type, page);
    }

    @GetMapping("/movies/{imdbId}")
    public OmdbMovieDetail getMovie(@PathVariable String imdbId) {
        return movieService.getById(imdbId);
    }

    @GetMapping("/favorites")
    public Map<String, Collection<FavoriteMovie>> listFavorites() {
        return Map.of("data", favoritesService.findAll());
    }

    @PostMapping("/favorites")
    public ResponseEntity<FavoriteMovie> saveFavorite(@Valid @RequestBody FavoriteRequest request) {
        FavoriteMovie movie = new FavoriteMovie(
                request.imdbID(),
                request.title(),
                request.poster() != null ? request.poster() : "",
                request.year() != null ? request.year() : ""
        );
        return ResponseEntity.status(201).body(favoritesService.save(movie));
    }

    @DeleteMapping("/favorites/{imdbId}")
    public ResponseEntity<Void> deleteFavorite(@PathVariable String imdbId) {
        boolean removed = favoritesService.delete(imdbId);
        if (!removed) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}

