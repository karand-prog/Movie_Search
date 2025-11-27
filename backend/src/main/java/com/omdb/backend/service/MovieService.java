package com.omdb.backend.service;

import com.omdb.backend.exception.OmdbException;
import com.omdb.backend.model.OmdbMovieDetail;
import com.omdb.backend.model.OmdbSearchResponse;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class MovieService {

    private final OmdbClient omdbClient;

    public MovieService(OmdbClient omdbClient) {
        this.omdbClient = omdbClient;
    }

    @Cacheable(cacheNames = "searchResults", key = "#query.toLowerCase() + '::' + (#type != null ? #type : 'all') + '::' + #page")
    public OmdbSearchResponse search(String query, String type, int page) {
        OmdbSearchResponse response = omdbClient.search(query, StringUtils.hasText(type) ? type : null, page);
        if (!response.isSuccess()) {
            throw new OmdbException(response.error() != null ? response.error() : "No results", HttpStatus.NOT_FOUND);
        }
        return response;
    }

    @Cacheable(cacheNames = "movieDetails", key = "#imdbId")
    public OmdbMovieDetail getById(String imdbId) {
        OmdbMovieDetail detail = omdbClient.fetchById(imdbId);
        if (!detail.isSuccess()) {
            throw new OmdbException(detail.error() != null ? detail.error() : "Movie not found", HttpStatus.NOT_FOUND);
        }
        return detail;
    }
}

