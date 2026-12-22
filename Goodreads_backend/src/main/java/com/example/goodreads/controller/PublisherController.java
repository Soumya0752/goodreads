package com.example.goodreads.controller;

import java.util.ArrayList;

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

import com.example.goodreads.entity.Book;
import com.example.goodreads.entity.Publisher;
import com.example.goodreads.serviceimpl.PublisherServiceImpl;

@RestController
public class PublisherController {

    @Autowired
    private PublisherServiceImpl publisherService;

    @GetMapping("/publishers")
    public ResponseEntity<ArrayList<Publisher>> getPublishers() {
        return ResponseEntity.ok(publisherService.getPublishers());
    }

    @GetMapping("/publishers/{publisherId}")
    public ResponseEntity<Publisher> getPublisherById(@PathVariable("publisherId") int publisherId) {
        return ResponseEntity.ok(publisherService.getPublisherById(publisherId));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/publishers")
    public ResponseEntity<Publisher> addPublisher(@Valid @RequestBody Publisher publisher) {
        Publisher savedPublisher = publisherService.addPublisher(publisher);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedPublisher);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/publishers/{publisherId}")
    public ResponseEntity<Publisher> updatePublisher(@PathVariable("publisherId") int publisherId,
                                                     @RequestBody Publisher publisher) {
        return ResponseEntity.ok(publisherService.updatePublisher(publisherId, publisher));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/publishers/{publisherId}")
    public ResponseEntity<Void> deletePublisher(@PathVariable("publisherId") int publisherId) {
        publisherService.deletePublisher(publisherId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/publishers/{publisherId}/books")
    public ResponseEntity<ArrayList<Book>> getPublisherBooks(@PathVariable("publisherId") int publisherId) {
        return ResponseEntity.ok(publisherService.getPublisherBooks(publisherId));
    }

}
