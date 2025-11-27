package com.omdb.backend.exception;

import org.springframework.http.HttpStatus;

public class OmdbException extends RuntimeException {
    private final HttpStatus status;

    public OmdbException(String message, HttpStatus status) {
        super(message);
        this.status = status;
    }

    public HttpStatus getStatus() {
        return status;
    }
}

