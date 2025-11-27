package com.omdb.backend.model;

import com.fasterxml.jackson.annotation.JsonProperty;

public record FavoriteMovie(
        @JsonProperty("imdbID") String imdbId,
        String title,
        String poster,
        String year) {
}

