package com.omdb.backend.service;

import com.omdb.backend.model.FavoriteMovie;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class FavoritesService {

    private final Map<String, FavoriteMovie> favorites = new ConcurrentHashMap<>();

    public Collection<FavoriteMovie> findAll() {
        return favorites.values();
    }

    public FavoriteMovie save(FavoriteMovie movie) {
        favorites.put(movie.imdbId(), movie);
        return movie;
    }

    public boolean delete(String imdbId) {
        return favorites.remove(imdbId) != null;
    }
}

