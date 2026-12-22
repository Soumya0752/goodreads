package com.example.goodreads.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.access.prepost.PreAuthorize;

import jakarta.validation.Valid;

import com.example.goodreads.entity.Author;
import com.example.goodreads.entity.Book;
import com.example.goodreads.serviceimpl.AuthorServiceImpl;

@RestController
public class AuthorController {

    @Autowired
    private AuthorServiceImpl authorService;

    @GetMapping("/authors")
    public ResponseEntity<ArrayList<Author>> getAuthors() {
        return ResponseEntity.ok(authorService.getAuthors());
    }

    @GetMapping("/authors/{authorId}")
    public ResponseEntity<Author> getAuthorById(@PathVariable("authorId") int authorId) {
        return ResponseEntity.ok(authorService.getAuthorById(authorId));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/authors")
    public ResponseEntity<Author> addAuthor(@Valid @RequestBody Author author) {
        Author savedAuthor = authorService.addAuthor(author);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedAuthor);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/authors/{authorId}")
    public ResponseEntity<Author> updateAuthor(@PathVariable("authorId") int authorId,
                                               @RequestBody Author author) {
        return ResponseEntity.ok(authorService.updateAuthor(authorId, author));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/authors/{authorId}")
    public ResponseEntity<Void> deleteAuthor(@PathVariable("authorId") int authorId) {
        authorService.deleteAuthor(authorId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/authors/{authorId}/books")
    public ResponseEntity<List<Book>> getAuthorBooks(@PathVariable("authorId") int authorId) {
        return ResponseEntity.ok(authorService.getAuthorBooks(authorId));
    }

}
