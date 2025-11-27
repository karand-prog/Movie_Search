package com.omdb.backend.model;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public record OmdbSearchResponse(
        @JsonProperty("Search") List<OmdbSearchItem> search,
        @JsonProperty("totalResults") String totalResults,
        @JsonProperty("Response") String response,
        @JsonProperty("Error") String error) {

    public boolean isSuccess() {
        return "True".equalsIgnoreCase(response);
    }
}

