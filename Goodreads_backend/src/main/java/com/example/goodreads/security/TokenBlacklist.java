package com.example.goodreads.security;

import java.util.HashSet;
import java.util.Set;

import org.springframework.stereotype.Component;

// Remembers the tokens of users who logged out.
// A JWT is valid until it expires (10 hours), so the server cannot "delete" it.
// Instead we keep a list of logged-out tokens and refuse them in the filter.
// The list lives in memory, so it is cleared when the server restarts (fine for learning).
@Component
public class TokenBlacklist {

    private final Set<String> loggedOutTokens = new HashSet<>();

    public void add(String token) {
        loggedOutTokens.add(token);
    }

    public boolean contains(String token) {
        return loggedOutTokens.contains(token);
    }
}
