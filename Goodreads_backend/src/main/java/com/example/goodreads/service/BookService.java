package com.example.goodreads.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.example.goodreads.entity.Author;
import com.example.goodreads.entity.Book;
import com.example.goodreads.entity.Publisher;

public interface BookService {
    ArrayList<Book> getBooks();

    Book getBookById(int bookId);

    Book addBook(Book book);

    Book updateBook(int bookId, Book book);

    void deleteBook(int bookId);

    Publisher getBookPublisher(int bookId);

    Page<Book> getBooksBySearchQuery(String searchQuery, Pageable pageable);

    List<Author> getBookAuthors(int bookId);

}
