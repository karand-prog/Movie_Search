package com.omdb.backend.service;

import com.omdb.backend.config.OmdbProperties;
import com.omdb.backend.exception.OmdbException;
import com.omdb.backend.model.OmdbMovieDetail;
import com.omdb.backend.model.OmdbSearchResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.util.UriComponentsBuilder;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Component
public class OmdbClient {

    private final RestTemplate restTemplate;
    private final OmdbProperties properties;

    public OmdbClient(RestTemplate restTemplate, OmdbProperties properties) {
        this.restTemplate = restTemplate;
        this.properties = properties;
    }

    public OmdbSearchResponse search(String query, String type, int page) {
        Map<String, String> params = new HashMap<>();
        params.put("s", query);
        params.put("type", type);
        params.put("page", String.valueOf(page));
        return execute(params, OmdbSearchResponse.class);
    }

    public OmdbMovieDetail fetchById(String imdbId) {
        Map<String, String> params = new HashMap<>();
        params.put("i", imdbId);
        params.put("plot", "full");
        return execute(params, OmdbMovieDetail.class);
    }

    private <T> T execute(Map<String, String> params, Class<T> clazz) {
        if (!StringUtils.hasText(properties.getApiKey())) {
            throw new OmdbException("OMDB_API_KEY is missing", HttpStatus.INTERNAL_SERVER_ERROR);
        }

        UriComponentsBuilder builder = UriComponentsBuilder.fromHttpUrl(properties.getBaseUrl())
                .queryParam("apikey", properties.getApiKey());
        params.forEach((key, value) -> {
            if (StringUtils.hasText(value)) {
                builder.queryParam(key, value);
            }
        });
        try {
            return restTemplate.getForObject(builder.build().toUri(), clazz);
        } catch (RestClientException ex) {
            throw new OmdbException("Failed to reach OMDB: " + ex.getMessage(), HttpStatus.BAD_GATEWAY);
        }
    }
}

