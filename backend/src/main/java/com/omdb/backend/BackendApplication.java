package com.omdb.backend;

import com.omdb.backend.config.CacheSettings;
import com.omdb.backend.config.CorsProperties;
import com.omdb.backend.config.OmdbProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
@EnableConfigurationProperties({OmdbProperties.class, CacheSettings.class, CorsProperties.class})
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

}
