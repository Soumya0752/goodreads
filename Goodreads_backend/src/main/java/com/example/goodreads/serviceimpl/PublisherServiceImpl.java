package com.example.goodreads.serviceimpl;

import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.goodreads.entity.Book;
import com.example.goodreads.entity.Publisher;
import com.example.goodreads.exception.PublisherNotFoundException;
import com.example.goodreads.repository.BookRepository;
import com.example.goodreads.repository.PublisherRepository;
import com.example.goodreads.service.PublisherService;

@Service
public class PublisherServiceImpl implements PublisherService {

    private static final Logger logger =
            LoggerFactory.getLogger(PublisherServiceImpl.class);

    @Autowired
    private PublisherRepository publisherRepository;

    @Autowired
    private BookRepository bookRepository;

    @Override
    public ArrayList<Publisher> getPublishers() {
        List<Publisher> publisherList = publisherRepository.findAll();
        ArrayList<Publisher> publishers = new ArrayList<>(publisherList);
        return publishers;
    }

    @Override
    public Publisher getPublisherById(int publisherId) {
        return publisherRepository.findById(publisherId)
                .orElseThrow(() -> new PublisherNotFoundException(publisherId));
    }

    @Override
    public Publisher addPublisher(Publisher publisher) {
        Publisher savedPublisher = publisherRepository.save(publisher);
        logger.info("Publisher added: id {}, name {}", savedPublisher.getPublisherId(), savedPublisher.getPublisherName());
        return savedPublisher;
    }

    @Override
    public Publisher updatePublisher(int publisherId, Publisher publisher) {
        Publisher newPublisher = publisherRepository.findById(publisherId)
                .orElseThrow(() -> new PublisherNotFoundException(publisherId));
        if (publisher.getPublisherName() != null) {
            newPublisher.setPublisherName(publisher.getPublisherName());
        }
        publisherRepository.save(newPublisher);
        return newPublisher;
    }

    @Override
    public void deletePublisher(int publisherId) {
        publisherRepository.findById(publisherId)
                .orElseThrow(() -> new PublisherNotFoundException(publisherId));
        publisherRepository.deleteById(publisherId);
        logger.info("Publisher deleted: id {}", publisherId);
    }

    @Override
    public ArrayList<Book> getPublisherBooks(int publisherId) {
        Publisher publisher = publisherRepository.findById(publisherId)
                .orElseThrow(() -> new PublisherNotFoundException(publisherId));
        List<Book> bookList = bookRepository.findByPublisher(publisher);
        ArrayList<Book> books = new ArrayList<>(bookList);
        return books;
    }

}
