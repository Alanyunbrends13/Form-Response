package com.furb.form_response.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Libera o acesso à API para o frontend, que roda em uma origem diferente
 * (ex.: Live Server em http://127.0.0.1:5500 ou arquivo aberto direto no navegador).
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    private static final String TODAS_AS_ROTAS = "/**";
    private static final String[] METODOS_PERMITIDOS = { "GET", "POST", "PUT", "DELETE", "OPTIONS" };

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping(TODAS_AS_ROTAS)
                .allowedOriginPatterns("*")
                .allowedMethods(METODOS_PERMITIDOS)
                .allowedHeaders("*");
    }
}
