package com.example.goodreads.serviceimpl;

import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.goodreads.entity.Author;
import com.example.goodreads.entity.Book;
import com.example.goodreads.exception.AuthorNotFoundException;
import com.example.goodreads.exception.BookNotFoundException;
import com.example.goodreads.repository.AuthorRepository;
import com.example.goodreads.repository.BookRepository;
import com.example.goodreads.service.AuthorService;

@Service
public class AuthorServiceImpl implements AuthorService {

    private static final Logger logger =
            LoggerFactory.getLogger(AuthorServiceImpl.class);

    @Autowired
    private AuthorRepository authorRepository;

    @Autowired
    private BookRepository bookRepository;

    @Override
    public ArrayList<Author> getAuthors() {
        List<Author> authorList = authorRepository.findAll();
        ArrayList<Author> authors = new ArrayList<>(authorList);
        return authors;
    }

    @Override
    public Author getAuthorById(int authorId) {
        return authorRepository.findById(authorId)
                .orElseThrow(() -> new AuthorNotFoundException(authorId));
    }

    @Override
    public Author addAuthor(Author author) {
        List<Book> books = new ArrayList<>();

        if (author.getBooks() != null) {
            for (Book book : author.getBooks()) {
                int bookId = book.getId();
                books.add(bookRepository.findById(bookId)
                        .orElseThrow(() -> new BookNotFoundException(bookId)));
            }
        }

        author.setBooks(books);
        Author savedAuthor = authorRepository.save(author);

        for (Book book : books) {
            book.getAuthors().add(savedAuthor);
        }
        bookRepository.saveAll(books);

        logger.info("Author added: id {}, name {}", savedAuthor.getAuthorId(), savedAuthor.getAuthorName());
        return savedAuthor;
    }

    @Override
    public Author updateAuthor(int authorId, Author author) {
        Author newAuthor = authorRepository.findById(authorId)
                .orElseThrow(() -> new AuthorNotFoundException(authorId));

        if (author.getAuthorName() != null) {
            newAuthor.setAuthorName(author.getAuthorName());
        }

        if (author.getBooks() != null) {
            List<Book> newBooks = new ArrayList<>();
            for (Book book : author.getBooks()) {
                int bookId = book.getId();
                newBooks.add(bookRepository.findById(bookId)
                        .orElseThrow(() -> new BookNotFoundException(bookId)));
            }

            List<Book> oldBooks = newAuthor.getBooks();
            for (Book book : oldBooks) {
                book.getAuthors().remove(newAuthor);
            }
            bookRepository.saveAll(oldBooks);

            for (Book book : newBooks) {
                book.getAuthors().add(newAuthor);
            }
            bookRepository.saveAll(newBooks);

            newAuthor.setBooks(newBooks);
        }

        return authorRepository.save(newAuthor);
    }

    @Override
    public void deleteAuthor(int authorId) {
        Author author = authorRepository.findById(authorId)
                .orElseThrow(() -> new AuthorNotFoundException(authorId));

        List<Book> books = author.getBooks();
        for (Book book : books) {
            book.getAuthors().remove(author);
        }
        bookRepository.saveAll(books);

        authorRepository.deleteById(authorId);
        logger.info("Author deleted: id {}", authorId);
    }

    @Override
    public List<Book> getAuthorBooks(int authorId) {
        Author author = authorRepository.findById(authorId)
                .orElseThrow(() -> new AuthorNotFoundException(authorId));
        return author.getBooks();
    }

}
