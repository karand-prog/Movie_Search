package com.omdb.backend.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.util.StringUtils;

@ConfigurationProperties(prefix = "omdb")
public class OmdbProperties {

    private String apiKey;
    private String baseUrl = "https://www.omdbapi.com/";

    public String getApiKey() {
        return apiKey;
    }

    public void setApiKey(String apiKey) {
        this.apiKey = apiKey;
    }

    public String getBaseUrl() {
        return baseUrl;
    }

    public void setBaseUrl(String baseUrl) {
        if (StringUtils.hasText(baseUrl)) {
            this.baseUrl = baseUrl;
        }
    }
}

