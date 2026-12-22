package com.example.goodreads.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import com.example.goodreads.security.JwtAuthenticationFilter;

import java.util.List;
import org.springframework.beans.factory.annotation.Value;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity   // Turns on @PreAuthorize checks on controller methods
public class SecurityConfig {


    @Value("${CORS_ALLOWED_ORIGINS:http://localhost:5173}")
    private String[] allowedOrigins;

    // Our JWT filter: checks the token on every request
    @Autowired
    private JwtAuthenticationFilter jwtAuthFilter;

    // BCrypt: hashes passwords at register and checks them at login
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // Spring Security's own credential checker, exposed so AuthController can use it in /login
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config)
            throws Exception {
        return config.getAuthenticationManager();
    }

    // CORS: the React app on localhost:5173 may call this backend
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(allowedOrigins));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))      // Use the CORS rules above
            .csrf(csrf -> csrf.disable())                                            // Allow POST from Postman
            .headers(headers -> headers.frameOptions(frame -> frame.sameOrigin()))   // Let the H2 console show its frames
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))      // No session: every request carries the token
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/auth/**").permitAll()                             // Register and login are open
                .requestMatchers("/h2-console/**").permitAll()                       // H2 console is open
                .anyRequest().authenticated()                                        // Everything else needs a valid token
            )
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);   // Read the token first

            // Basic Auth removed: .httpBasic(...) is gone – only a token logs you in

        return http.build();
    }
}
