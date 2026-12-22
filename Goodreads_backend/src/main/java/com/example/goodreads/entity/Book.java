package com.example.goodreads.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

@Entity
@Table(name = "book")
public class Book {

    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @NotBlank(message = "Book name is required")
    @Column(name = "name")
    private String name;

    @Column(name = "imageurl")
    private String imageUrl;

    // A short summary shown on the book card and details page
    @Column(name = "description")
    private String description;

    // The full text of the book. @Lob = large object, because it can be very long
    @Lob
    @Column(name = "bookcontent")
    private String bookContent;

    @NotNull(message = "Publisher is required")
    @ManyToOne
    @JoinColumn(name = "publisherid")
    private Publisher publisher;

    @ManyToMany
    @JoinTable(
        name = "book_author",
        joinColumns = @JoinColumn(name = "bookid"),
        inverseJoinColumns = @JoinColumn(name = "authorid"))
    @JsonIgnoreProperties("books")
    private List<Author> authors;

    // Only a no-argument constructor: Jackson (the JSON library) uses it to build a Book
    // from request JSON. An extra constructor with parameters confuses Jackson when a Book
    // is nested inside an Author request, for example { "authorName": "...", "books": [{ "id": 2 }] }
    public Book() {}

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBookContent() {
        return bookContent;
    }

    public void setBookContent(String bookContent) {
        this.bookContent = bookContent;
    }

    public Publisher getPublisher() {
        return publisher;
    }

    public void setPublisher(Publisher publisher) {
        this.publisher = publisher;
    }

    public List<Author> getAuthors() {
        return authors;
    }

    public void setAuthors(List<Author> authors) {
        this.authors = authors;
    }
}
