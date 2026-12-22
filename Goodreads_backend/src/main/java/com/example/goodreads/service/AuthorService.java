package com.example.goodreads.service;

import java.util.ArrayList;
import java.util.List;

import com.example.goodreads.entity.Author;
import com.example.goodreads.entity.Book;

public interface AuthorService {
    ArrayList<Author> getAuthors();

    Author getAuthorById(int authorId);

    Author addAuthor(Author author);

    Author updateAuthor(int authorId, Author author);

    void deleteAuthor(int authorId);

    List<Book> getAuthorBooks(int authorId);

}
