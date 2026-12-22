package com.example.goodreads.service;

import java.util.ArrayList;

import com.example.goodreads.entity.Book;
import com.example.goodreads.entity.Publisher;

public interface PublisherService {
    ArrayList<Publisher> getPublishers();

    Publisher getPublisherById(int publisherId);

    Publisher addPublisher(Publisher publisher);

    Publisher updatePublisher(int publisherId, Publisher publisher);

    void deletePublisher(int publisherId);

    ArrayList<Book> getPublisherBooks(int publisherId);

}
