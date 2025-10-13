package com.example.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**") // allow all endpoints
                .allowedOriginPatterns(
                    "http://localhost:*", 
                    "http://127.0.0.1:*",
                    "http://localhost:4200",
                    "http://localhost:4201", 
                    "http://localhost:4202",
                    "http://localhost:53873" // specific port from error
                ) // allow any localhost port
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "HEAD") // allowed HTTP methods
                .allowedHeaders("*") // allow all headers
                .allowCredentials(true) // allow cookies/credentials if needed
                .maxAge(3600); // cache preflight response for 1 hour
    }
}
