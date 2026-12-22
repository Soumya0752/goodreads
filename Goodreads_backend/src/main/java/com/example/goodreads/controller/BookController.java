package com.example.goodreads.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.access.prepost.PreAuthorize;

import jakarta.validation.Valid;

import com.example.goodreads.entity.Author;
import com.example.goodreads.entity.Book;
import com.example.goodreads.entity.Publisher;
import com.example.goodreads.serviceimpl.BookServiceImpl;

@RestController
public class BookController {

    @Autowired
    private BookServiceImpl bookService;

    @GetMapping("/books")
    public ResponseEntity<Page<Book>> getBooks(
            @RequestParam(value = "search_q", required = false) String searchQuery,
            Pageable pageable) {
        return ResponseEntity.ok(bookService.getBooksBySearchQuery(searchQuery, pageable));
    }

    @GetMapping("/books/{bookId}")
    public ResponseEntity<Book> getBookById(@PathVariable("bookId") int bookId) {
        return ResponseEntity.ok(bookService.getBookById(bookId));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/books")
    public ResponseEntity<Book> addBook(@Valid @RequestBody Book book) {
        Book savedBook = bookService.addBook(book);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedBook);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/books/{bookId}")
    public ResponseEntity<Book> updateBook(@PathVariable("bookId") int bookId, @RequestBody Book book) {
        return ResponseEntity.ok(bookService.updateBook(bookId, book));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/books/{bookId}")
    public ResponseEntity<Void> deleteBook(@PathVariable("bookId") int bookId) {
        bookService.deleteBook(bookId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/books/{bookId}/publisher")
    public ResponseEntity<Publisher> getBookPublisher(@PathVariable("bookId") int bookId) {
        return ResponseEntity.ok(bookService.getBookPublisher(bookId));
    }

    @GetMapping("/books/{bookId}/authors")
    public ResponseEntity<List<Author>> getBookAuthors(@PathVariable("bookId") int bookId) {
        return ResponseEntity.ok(bookService.getBookAuthors(bookId));
    }

}
