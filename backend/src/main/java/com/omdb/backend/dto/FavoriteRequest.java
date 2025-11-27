package com.omdb.backend.dto;

import jakarta.validation.constraints.NotBlank;

public record FavoriteRequest(
        @NotBlank(message = "imdbID is required") String imdbID,
        @NotBlank(message = "title is required") String title,
        String poster,
        String year) {
}

