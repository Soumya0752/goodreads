package com.example.goodreads.exception;

public class AuthorNotFoundException extends RuntimeException {

    public AuthorNotFoundException(int id) {
        super("Author not found with id: " + id);
    }
}
