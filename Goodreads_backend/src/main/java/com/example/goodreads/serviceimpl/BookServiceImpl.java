package com.example.goodreads.serviceimpl;

import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.goodreads.entity.Author;
import com.example.goodreads.entity.Book;
import com.example.goodreads.entity.Publisher;
import com.example.goodreads.exception.AuthorNotFoundException;
import com.example.goodreads.exception.BookNotFoundException;
import com.example.goodreads.exception.PublisherNotFoundException;
import com.example.goodreads.repository.AuthorRepository;
import com.example.goodreads.repository.BookRepository;
import com.example.goodreads.repository.PublisherRepository;
import com.example.goodreads.service.BookService;

@Service
public class BookServiceImpl implements BookService {

    private static final Logger logger =
            LoggerFactory.getLogger(BookServiceImpl.class);

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private PublisherRepository publisherRepository;

    @Autowired
    private AuthorRepository authorRepository;

    @Override
    public ArrayList<Book> getBooks() {
        List<Book> bookList = bookRepository.findAll();
        ArrayList<Book> books = new ArrayList<>(bookList);
        return books;
    }

    @Override
    public Book getBookById(int bookId) {
        logger.debug("Looking up book id {}", bookId);
        return bookRepository.findById(bookId)
                .orElseThrow(() -> new BookNotFoundException(bookId));
    }

    @Override
    public Book addBook(Book book) {
        int publisherId = book.getPublisher().getPublisherId();
        Publisher publisher = publisherRepository.findById(publisherId)
                .orElseThrow(() -> new PublisherNotFoundException(publisherId));
        book.setPublisher(publisher);

        if (book.getAuthors() != null) {
            List<Author> authors = new ArrayList<>();
            for (Author author : book.getAuthors()) {
                int authorId = author.getAuthorId();
                authors.add(authorRepository.findById(authorId)
                        .orElseThrow(() -> new AuthorNotFoundException(authorId)));
            }
            book.setAuthors(authors);
        }

        Book savedBook = bookRepository.save(book);
        logger.info("Book added: id {}, name {}", savedBook.getId(), savedBook.getName());
        return savedBook;
    }

    @Override
    public Book updateBook(int bookId, Book book) {
        Book newBook = bookRepository.findById(bookId)
                .orElseThrow(() -> new BookNotFoundException(bookId));

        if (book.getName() != null) {
            newBook.setName(book.getName());
        }
        if (book.getImageUrl() != null) {
            newBook.setImageUrl(book.getImageUrl());
        }
        if (book.getDescription() != null) {
            newBook.setDescription(book.getDescription());
        }
        if (book.getBookContent() != null) {
            newBook.setBookContent(book.getBookContent());
        }
        if (book.getPublisher() != null) {
            int publisherId = book.getPublisher().getPublisherId();
            Publisher newPublisher = publisherRepository.findById(publisherId)
                    .orElseThrow(() -> new PublisherNotFoundException(publisherId));
            newBook.setPublisher(newPublisher);
        }
        if (book.getAuthors() != null) {
            List<Author> authors = new ArrayList<>();
            for (Author author : book.getAuthors()) {
                int authorId = author.getAuthorId();
                authors.add(authorRepository.findById(authorId)
                        .orElseThrow(() -> new AuthorNotFoundException(authorId)));
            }
            newBook.setAuthors(authors);
        }

        return bookRepository.save(newBook);
    }

    @Override
    public void deleteBook(int bookId) {
        bookRepository.findById(bookId)
                .orElseThrow(() -> new BookNotFoundException(bookId));
        bookRepository.deleteById(bookId);
        logger.info("Book deleted: id {}", bookId);
    }

    @Override
    public Publisher getBookPublisher(int bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new BookNotFoundException(bookId));
        return book.getPublisher();
    }

    @Override
    public Page<Book> getBooksBySearchQuery(String searchQuery, Pageable pageable) {
        if (searchQuery != null) {
            return bookRepository.getBooksBySearchQuery(searchQuery, pageable);
        } else {
            return bookRepository.findAll(pageable);
        }
    }

    @Override
    public List<Author> getBookAuthors(int bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new BookNotFoundException(bookId));
        return book.getAuthors();
    }

}
