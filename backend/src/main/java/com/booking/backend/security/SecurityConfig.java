package com.booking.backend.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;
import org.springframework.security.web.header.writers.ReferrerPolicyHeaderWriter.ReferrerPolicy;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {
    /**
     * Comma-separated list of browser origins allowed to call the API directly.
     * Overridable with the APP_CORS_ALLOWED_ORIGINS env var. The defaults cover
     * local dev (localhost:3000) and the deployed frontend on Vercel
     * (yorune.space / www.yorune.space). Even with the Vercel same-origin proxy,
     * the proxy forwards the browser's Origin header, so the public domain must
     * still be allow-listed here.
     */
    @Value("${app.cors.allowed-origins:http://localhost:3000,https://yorune.space,https://www.yorune.space}")
    private String allowedOrigins;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * The Next.js frontend runs on http://localhost:3000 and calls this API on
     * http://localhost:8080 — a cross-origin browser client. Without this, every
     * preflight is rejected with 403 "Invalid CORS request" and the UI cannot
     * reach the API at all. An explicit origin (never "*") is required because
     * credentials are allowed: the HttpOnly auth cookie and the XSRF-TOKEN
     * cookie must both flow on cross-origin requests.
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(allowedOrigins.split("\\s*,\\s*")));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        config.setAllowedHeaders(List.of(HttpHeaders.CONTENT_TYPE, HttpHeaders.AUTHORIZATION, "X-XSRF-TOKEN"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L); // cache preflights for 1h
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", config);
        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtAuthFilter jwtAuthFilter) throws Exception {
        // Auth runs via the HttpOnly "token" cookie (see AuthController), so CSRF
        // protection is mandatory. Double-submit pattern: a readable XSRF-TOKEN
        // cookie must be echoed in the X-XSRF-TOKEN header on every mutating request.
        // The plain (non-Xor) request handler is deliberate: Xor masks the token for
        // HTML form rendering, which would break the raw cookie round-trip, and BREACH
        // only applies to tokens reflected in response bodies, not cookies.
        http.csrf(csrf -> csrf
                .csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())
                .csrfTokenRequestHandler(new CsrfTokenRequestAttributeHandler()))
            .cors(Customizer.withDefaults()) // resolves the CorsConfigurationSource bean above
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            // XSS / content-exfiltration hardening for a pure JSON API.
            // default-src 'none' means browsers must not load/execute scripts, styles,
            // frames, etc. from these endpoints (they return JSON, never HTML).
            // nosniff blocks MIME-sniffing; DENY blocks clickjacking via framing;
            // no-referrer stops the auth/origin leaking on navigation away.
            .headers(headers -> headers
                    .contentSecurityPolicy(csp -> csp
                            .policyDirectives("default-src 'none'; frame-ancestors 'none'"))
                    .contentTypeOptions(Customizer.withDefaults()) // X-Content-Type-Options: nosniff
                    .frameOptions(frame -> frame.deny())           // X-Frame-Options: DENY
                    .referrerPolicy(referrer -> referrer
                            .policy(ReferrerPolicy.NO_REFERRER))   // Referrer-Policy: no-referrer
            )
            // Populates the SecurityContext from the HttpOnly "token" JWT cookie so
            // authenticated endpoints (bookings, resources, ...) actually work.
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
            .authorizeHttpRequests(auth -> auth.requestMatchers("/api/auth/**").permitAll()
                                               .requestMatchers("/api/admin/**").hasAuthority("ADMIN")
                                               .anyRequest().authenticated()
        );
        return http.build();
    }
}
