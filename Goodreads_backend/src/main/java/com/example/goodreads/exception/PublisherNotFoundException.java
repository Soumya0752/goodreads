package com.example.goodreads.exception;

public class PublisherNotFoundException extends RuntimeException {

    public PublisherNotFoundException(int id) {
        super("Publisher not found with id: " + id);
    }
}
