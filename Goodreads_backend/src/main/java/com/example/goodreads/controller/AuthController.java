package com.example.goodreads.controller;

import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.goodreads.entity.AppUser;
import com.example.goodreads.repository.UserRepository;
import com.example.goodreads.security.JwtUtil;
import com.example.goodreads.security.TokenBlacklist;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private TokenBlacklist tokenBlacklist;

    @PostMapping("/register")
    public String register(@RequestBody AppUser user) {
        // Replace the typed password with its BCrypt hash, then save
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
        return "User registered successfully";
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody AppUser loginRequest) {
        // 1. Check the username and password (wrong password → exception → no token)
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                loginRequest.getUsername(), loginRequest.getPassword()));

        // 2. Load the user again to get the role for the token
        AppUser user = userRepository.findByUsername(loginRequest.getUsername()).orElseThrow();

        // 3. Build the token with the username and role
        String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name());

        // 4. Send it back as JSON: { "token": "..." }
        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        return response;
    }

    @PostMapping("/logout")
    public Map<String, String> logout(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {

        Map<String, String> response = new HashMap<>();

        // The header looks like: "Bearer eyJhbGciOi..."
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            response.put("message", "No token found, nothing to log out");
            return response;
        }

        // Remove the "Bearer " part, then remember the token as logged out.
        // From now on the filter refuses it, even though it has not expired.
        String token = authHeader.substring(7);
        tokenBlacklist.add(token);

        response.put("message", "Logged out successfully");
        return response;
    }
}
